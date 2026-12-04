import { useEffect, useMemo, useState } from "react";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import { onAuthStateChanged, signInWithPopup, signOut, type User } from "firebase/auth";
import {
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  isAuthorizedAdminEmail,
  testFirestoreConnection,
} from "../lib/firebase";
import {
  CASE_STUDIES,
  CERTIFICATIONS,
  DEFAULT_EDITABLE_PROFILE,
  DEFAULT_INSIGHTS,
  RESEARCH_ITEMS,
} from "../data/portfolioData";
import type {
  CertificationItem,
  EditableProfileData,
  PortfolioInsight,
  ProjectCaseStudy,
  ResearchItem,
} from "../types/portfolio";

function mergeById<T extends { id: string }>(defaults: T[], remote: T[]): T[] {
  const map = new Map<string, T>();
  for (const item of defaults) {
    map.set(item.id, item);
  }
  for (const item of remote) {
    map.set(item.id, item);
  }
  return Array.from(map.values());
}

export function usePortfolioStore() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [dbProjects, setDbProjects] = useState<ProjectCaseStudy[]>([]);
  const [dbResearch, setDbResearch] = useState<ResearchItem[]>([]);
  const [dbInsights, setDbInsights] = useState<PortfolioInsight[]>([]);
  const [dbCertifications, setDbCertifications] = useState<CertificationItem[]>([]);
  const [dbProfile, setDbProfile] = useState<EditableProfileData | null>(null);
  const [firestoreOnline, setFirestoreOnline] = useState<boolean>(true);

  const isAdmin = Boolean(
    user && isAuthorizedAdminEmail(user.email) && user.emailVerified
  );

  useEffect(() => {
    testFirestoreConnection().then((ok) => setFirestoreOnline(ok));
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);

      if (
        nextUser &&
        isAuthorizedAdminEmail(nextUser.email) &&
        nextUser.emailVerified
      ) {
        const adminPath = `admins/${nextUser.uid}`;
        try {
          const snap = await getDoc(doc(db, "admins", nextUser.uid));
          if (!snap.exists()) {
            await setDoc(doc(db, "admins", nextUser.uid), {
              uid: nextUser.uid,
              email: nextUser.email,
              role: "admin",
              createdAt: serverTimestamp(),
            });
          }
        } catch (err) {
          console.warn("Admin record sync note:", err);
          void adminPath;
        }
      }
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!authReady) return;

    const projQuery = isAdmin
      ? query(collection(db, "portfolio_projects"))
      : query(
          collection(db, "portfolio_projects"),
          where("publishState", "==", "published")
        );

    const unsubProj = onSnapshot(
      projQuery,
      (snap) => {
        const items = snap.docs
          .map((d) => {
            const raw = d.data() as Record<string, unknown>;
            const nested = (raw.caseStudy as Record<string, unknown> | undefined) || {};
            return {
              ...raw,
              ...nested,
            } as unknown as ProjectCaseStudy;
          })
          // Filter out any legacy pre-rename koranest record if present in Firestore
          .filter((p) => p.id !== "koranest");
        setDbProjects(items);
      },
      (err) => {
        console.warn("Projects listener warning:", err.message);
      }
    );

    const resQuery = isAdmin
      ? query(collection(db, "research_items"))
      : query(
          collection(db, "research_items"),
          where("publishState", "==", "published"),
          where("isPrivate", "==", false)
        );

    const unsubRes = onSnapshot(
      resQuery,
      (snap) => {
        const items = snap.docs
          .map((d) => d.data() as ResearchItem)
          .filter((r) => r.id !== "mas-agentic-publication");
        setDbResearch(items);
      },
      (err) => {
        console.warn("Research listener warning:", err.message);
      }
    );

    const certQuery = isAdmin
      ? query(collection(db, "portfolio_certifications"))
      : query(
          collection(db, "portfolio_certifications"),
          where("publishState", "==", "published")
        );

    const unsubCerts = onSnapshot(
      certQuery,
      (snap) => {
        const items = snap.docs.map((d) => d.data() as CertificationItem);
        setDbCertifications(items);
      },
      (err) => {
        console.warn("Certifications listener warning:", err.message);
      }
    );

    const insQuery = isAdmin
      ? query(collection(db, "ai_insights"))
      : query(
          collection(db, "ai_insights"),
          where("publishState", "==", "published")
        );

    const unsubIns = onSnapshot(
      insQuery,
      (snap) => {
        const items = snap.docs.map((d) => d.data() as PortfolioInsight);
        setDbInsights(items);
      },
      (err) => {
        console.warn("Insights listener warning:", err.message);
      }
    );

    const unsubProfile = onSnapshot(
      doc(db, "portfolio_profile", "main"),
      (snap) => {
        if (snap.exists()) {
          setDbProfile(snap.data() as EditableProfileData);
        }
      },
      (err) => {
        console.warn("Profile listener warning:", err.message);
      }
    );

    return () => {
      unsubProj();
      unsubRes();
      unsubCerts();
      unsubIns();
      unsubProfile();
    };
  }, [authReady, isAdmin]);

  const allProjects = useMemo(
    () => mergeById(CASE_STUDIES, dbProjects),
    [dbProjects]
  );

  const publicProjects = useMemo(
    () => allProjects.filter((p) => p.publishState === "published"),
    [allProjects]
  );

  const allResearch = useMemo(
    () => mergeById(RESEARCH_ITEMS, dbResearch),
    [dbResearch]
  );

  const publicResearch = useMemo(
    () => allResearch.filter((r) => r.publishState === "published" && !r.isPrivate),
    [allResearch]
  );

  const allCertifications = useMemo(
    () => mergeById(CERTIFICATIONS, dbCertifications),
    [dbCertifications]
  );

  const publicCertifications = useMemo(
    () =>
      allCertifications.filter(
        (c) => (c.publishState || "published") === "published"
      ),
    [allCertifications]
  );

  const allInsights = useMemo(
    () => mergeById(DEFAULT_INSIGHTS, dbInsights),
    [dbInsights]
  );

  const publicInsights = useMemo(
    () => allInsights.filter((i) => i.publishState === "published"),
    [allInsights]
  );

  const editableProfile = useMemo(
    () => ({ ...DEFAULT_EDITABLE_PROFILE, ...(dbProfile || {}) }),
    [dbProfile]
  );

  const signInAdmin = async () => {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  };

  const signOutAdmin = async () => {
    await signOut(auth);
  };

  const getAdminIdToken = async (): Promise<string> => {
    if (!auth.currentUser) throw new Error("Not signed in");
    return auth.currentUser.getIdToken();
  };

  const saveProject = async (project: ProjectCaseStudy) => {
    if (!auth.currentUser || !isAdmin) throw new Error("Admin sign-in required.");
    const path = `portfolio_projects/${project.id}`;
    try {
      const ref = doc(db, "portfolio_projects", project.id);
      const existing = await getDoc(ref);
      const payload = {
        id: project.id,
        title: project.title.slice(0, 180),
        subtitle: (project.subtitle || "").slice(0, 300),
        portfolioSection: project.portfolioSection,
        category: project.category.slice(0, 120),
        status: project.status,
        publishState: project.publishState,
        featured: Boolean(project.featured),
        year: (project.year || "").slice(0, 40),
        role: (project.role || "").slice(0, 200),
        summary: project.summary.slice(0, 1200),
        liveUrl: (project.liveUrl || "").slice(0, 500),
        secondaryUrl: (project.secondaryUrl || "").slice(0, 500),
        prototypeUrl: (project.prototypeUrl || "").slice(0, 500),
        videoUrl: (project.videoUrl || "").slice(0, 500),
        repoUrl: (project.repoUrl || "").slice(0, 500),
        layoutStyle: project.layoutStyle || "hero-split",
        technologies: (project.technologies || []).slice(0, 20),
        gallery: (project.gallery || []).slice(0, 20),
        caseStudy: {
          overview: project.overview,
          problemStatement: project.problemStatement,
          targetUsers: project.targetUsers,
          motivation: project.motivation,
          designApproach: project.designApproach,
          keyFeatures: project.keyFeatures,
          challenges: project.challenges,
          tradeoffs: project.tradeoffs,
          lessonsLearned: project.lessonsLearned,
          futureImprovements: project.futureImprovements,
          links: project.links,
          tags: project.tags || [],
          uxDetails: project.uxDetails || null,
          visualIdentityNote: project.visualIdentityNote || "",
          disclaimerNote: project.disclaimerNote || "",
          verificationTier: project.verificationTier || "User-Confirmed",
          mockupType: project.mockupType,
          isConceptualMockup: project.isConceptualMockup,
          missingVerificationItems: project.missingVerificationItems || [],
        },
        authorUid: existing.exists()
          ? (existing.data().authorUid as string)
          : auth.currentUser.uid,
        createdAt: existing.exists() ? existing.data().createdAt : serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(ref, payload);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const deleteProject = async (projectId: string) => {
    if (!auth.currentUser || !isAdmin) throw new Error("Admin sign-in required.");
    const path = `portfolio_projects/${projectId}`;
    try {
      await deleteDoc(doc(db, "portfolio_projects", projectId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const saveResearch = async (item: ResearchItem) => {
    if (!auth.currentUser || !isAdmin) throw new Error("Admin sign-in required.");
    const path = `research_items/${item.id}`;
    try {
      const ref = doc(db, "research_items", item.id);
      const existing = await getDoc(ref);
      await setDoc(ref, {
        id: item.id,
        title: item.title.slice(0, 300),
        category: item.category.slice(0, 120),
        classification: (item.classification || "").slice(0, 160),
        academicInstitution: (item.academicInstitution || "").slice(0, 200),
        department: (item.department || "").slice(0, 200),
        qualification: (item.qualification || "").slice(0, 180),
        courseCode: (item.courseCode || "").slice(0, 40),
        authors: (item.authors || "").slice(0, 300),
        supervisor: (item.supervisor || "").slice(0, 200),
        lecturer: (item.lecturer || "").slice(0, 200),
        myContribution: (item.myContribution || "").slice(0, 800),
        completionDate: (item.completionDate || "").slice(0, 80),
        status: item.status,
        publishState: item.publishState,
        isPrivate: Boolean(item.isPrivate),
        verificationTier: (item.verificationTier || "Extracted from Research Document").slice(0, 80),
        abstract: (item.abstract || "").slice(0, 4000),
        plainSummary: item.plainSummary.slice(0, 1500),
        researchProblem: (item.researchProblem || "").slice(0, 2000),
        objectives: (item.objectives || []).slice(0, 15),
        methodology: (item.methodology || "").slice(0, 2500),
        tools: (item.tools || []).slice(0, 20),
        keyFindings: (item.keyFindings || []).slice(0, 15),
        contribution: (item.contribution || "").slice(0, 2000),
        driveUrl: (item.driveUrl || "").slice(0, 500),
        authorUid: existing.exists()
          ? (existing.data().authorUid as string)
          : auth.currentUser.uid,
        createdAt: existing.exists() ? existing.data().createdAt : serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const deleteResearch = async (researchId: string) => {
    if (!auth.currentUser || !isAdmin) throw new Error("Admin sign-in required.");
    const path = `research_items/${researchId}`;
    try {
      await deleteDoc(doc(db, "research_items", researchId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const saveCertification = async (cert: CertificationItem) => {
    if (!auth.currentUser || !isAdmin) throw new Error("Admin sign-in required.");
    const path = `portfolio_certifications/${cert.id}`;
    try {
      const ref = doc(db, "portfolio_certifications", cert.id);
      const existing = await getDoc(ref);
      await setDoc(ref, {
        id: cert.id,
        title: cert.title.slice(0, 240),
        issuer: cert.issuer.slice(0, 160),
        year: (cert.year || "").slice(0, 60),
        status: cert.status,
        domain: cert.domain,
        publishState: cert.publishState || "published",
        imageUrl: (cert.imageUrl || "").slice(0, 500),
        credentialUrl: (cert.credentialUrl || "").slice(0, 500),
        description: (cert.description || "").slice(0, 800),
        authorUid: existing.exists()
          ? (existing.data().authorUid as string)
          : auth.currentUser.uid,
        createdAt: existing.exists() ? existing.data().createdAt : serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const deleteCertification = async (certId: string) => {
    if (!auth.currentUser || !isAdmin) throw new Error("Admin sign-in required.");
    const path = `portfolio_certifications/${certId}`;
    try {
      await deleteDoc(doc(db, "portfolio_certifications", certId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const saveProfile = async (profile: EditableProfileData) => {
    if (!auth.currentUser || !isAdmin) throw new Error("Admin sign-in required.");
    const path = "portfolio_profile/main";
    try {
      const ref = doc(db, "portfolio_profile", "main");
      const existing = await getDoc(ref);
      await setDoc(ref, {
        fullName: profile.fullName.slice(0, 160),
        tagline: profile.tagline.slice(0, 300),
        subheadline: profile.subheadline.slice(0, 800),
        bioPrimary: (profile.bioPrimary || "").slice(0, 2500),
        bioSecondary: (profile.bioSecondary || "").slice(0, 2500),
        location: (profile.location || "").slice(0, 160),
        availability: (profile.availability || "").slice(0, 240),
        authorUid: existing.exists()
          ? (existing.data().authorUid as string)
          : auth.currentUser.uid,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const saveInsight = async (insight: PortfolioInsight) => {
    if (!auth.currentUser || !isAdmin) throw new Error("Admin sign-in required.");
    const path = `ai_insights/${insight.id}`;
    try {
      const ref = doc(db, "ai_insights", insight.id);
      const existing = await getDoc(ref);
      await setDoc(ref, {
        id: insight.id,
        title: insight.title.slice(0, 240),
        kind: insight.kind,
        publishState: insight.publishState,
        summary: (insight.summary || "").slice(0, 600),
        body: insight.body.slice(0, 8000),
        tags: (insight.tags || []).slice(0, 12),
        authorUid: existing.exists()
          ? (existing.data().authorUid as string)
          : auth.currentUser.uid,
        createdAt: existing.exists() ? existing.data().createdAt : serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, path);
    }
  };

  const deleteInsight = async (insightId: string) => {
    if (!auth.currentUser || !isAdmin) throw new Error("Admin sign-in required.");
    const path = `ai_insights/${insightId}`;
    try {
      await deleteDoc(doc(db, "ai_insights", insightId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, path);
    }
  };

  const seedCatalogToFirestore = async () => {
    if (!auth.currentUser || !isAdmin) throw new Error("Admin sign-in required.");
    // Clean up legacy pre-rename documents if they existed
    try {
      await deleteDoc(doc(db, "portfolio_projects", "koranest"));
    } catch {
      // Ignore if absent
    }
    try {
      await deleteDoc(doc(db, "research_items", "mas-agentic-publication"));
    } catch {
      // Ignore if absent
    }
    for (const p of CASE_STUDIES) {
      await saveProject(p);
    }
    for (const r of RESEARCH_ITEMS) {
      await saveResearch(r);
    }
    for (const c of CERTIFICATIONS) {
      await saveCertification(c);
    }
    await saveProfile(DEFAULT_EDITABLE_PROFILE);
    for (const ins of DEFAULT_INSIGHTS) {
      await saveInsight(ins);
    }
  };

  return {
    user,
    authReady,
    isAdmin,
    firestoreOnline,
    allProjects,
    publicProjects,
    allResearch,
    publicResearch,
    allCertifications,
    publicCertifications,
    allInsights,
    publicInsights,
    editableProfile,
    signInAdmin,
    signOutAdmin,
    getAdminIdToken,
    saveProject,
    deleteProject,
    saveResearch,
    deleteResearch,
    saveCertification,
    deleteCertification,
    saveProfile,
    saveInsight,
    deleteInsight,
    seedCatalogToFirestore,
  };
}
