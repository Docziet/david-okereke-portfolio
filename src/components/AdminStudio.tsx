import { useEffect, useState, type ChangeEvent } from "react";
import toast from "react-hot-toast";
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Award,
  CheckCircle2,
  Database,
  FileText,
  ImagePlus,
  Loader2,
  Lock,
  LogOut,
  Plus,
  Save,
  Sparkles,
  Star,
  Trash2,
  Upload,
} from "lucide-react";
import { DISCREPANCIES_AUDIT } from "../data/portfolioData";
import { sanitizeSafeHref, sanitizeSafeImageSrc } from "../lib/urlSafety";
import type {
  CertificationItem,
  EditableProfileData,
  GalleryLayoutStyle,
  PortfolioInsight,
  PortfolioSection,
  ProjectCaseStudy,
  ProjectCategory,
  ProjectMediaItem,
  ProjectStatus,
  ResearchItem,
  VerificationTier,
} from "../types/portfolio";
import type { User } from "firebase/auth";

type AdminTab =
  | "checklist"
  | "projects"
  | "media"
  | "certifications"
  | "research"
  | "profile"
  | "ai-assistant";

type AdminAiTask =
  | "project-writer"
  | "profile-assistant"
  | "research-parser"
  | "portfolio-reviewer"
  | "career-positioning"
  | "content-writer"
  | "onboarding";

interface AdminAiResponse {
  headline: string;
  markdownResponse: string;
  structuredDraft?: {
    title?: string;
    subtitle?: string;
    category?: string;
    summary?: string;
    overview?: string;
    problemStatement?: string;
    designApproach?: string;
    role?: string;
    technologies?: string[];
    linkedinCopy?: string;
    seoDescription?: string;
  };
  checklist?: Array<{ priority?: string; item?: string; action?: string }>;
  clarifyingQuestions?: string[];
}

interface ImageAnalysisResult {
  screenshotType: string;
  suggestedCaption: string;
  suggestedAltText: string;
  suggestedProjectId?: string;
  suggestedGallerySlot: string;
  confidenceNote: string;
}

interface AdminStudioProps {
  user: User | null;
  isAdmin: boolean;
  firestoreOnline: boolean;
  allProjects: ProjectCaseStudy[];
  allResearch: ResearchItem[];
  allCertifications: CertificationItem[];
  allInsights: PortfolioInsight[];
  editableProfile: EditableProfileData;
  onSignIn: () => Promise<unknown>;
  onSignOut: () => Promise<void>;
  getAdminIdToken: () => Promise<string>;
  onSaveProject: (project: ProjectCaseStudy) => Promise<void>;
  onDeleteProject: (projectId: string) => Promise<void>;
  onSaveResearch: (item: ResearchItem) => Promise<void>;
  onDeleteResearch: (researchId: string) => Promise<void>;
  onSaveCertification: (cert: CertificationItem) => Promise<void>;
  onDeleteCertification: (certId: string) => Promise<void>;
  onSaveProfile: (profile: EditableProfileData) => Promise<void>;
  onSaveInsight: (insight: PortfolioInsight) => Promise<void>;
  onDeleteInsight: (insightId: string) => Promise<void>;
  onSeedCatalog: () => Promise<void>;
  onBackToPortfolio: () => void;
}

const emptyNewProject = (): ProjectCaseStudy => ({
  id: `project-${Date.now()}`,
  title: "",
  subtitle: "",
  portfolioSection: "under-development",
  category: "Software Development",
  tags: [],
  status: "In Development",
  publishState: "draft",
  featured: false,
  year: "2026",
  role: "Developer & Product Designer",
  summary: "",
  liveUrl: "",
  secondaryUrl: "",
  prototypeUrl: "",
  videoUrl: "",
  repoUrl: "",
  mockupType: "skillpath",
  isConceptualMockup: true,
  layoutStyle: "hero-split",
  gallery: [],
  technologies: [],
  visualIdentityNote: "",
  disclaimerNote: "",
  links: [],
  overview: "",
  problemStatement: "",
  targetUsers: "",
  motivation: "",
  designApproach: "",
  keyFeatures: { implemented: [], developing: [], planned: [] },
  challenges: [],
  tradeoffs: [],
  lessonsLearned: [],
  futureImprovements: [],
});

const emptyNewResearch = (): ResearchItem => ({
  id: `research-${Date.now()}`,
  title: "",
  category: "Applied AI & Systems",
  classification: "Academic Research",
  academicInstitution: "Federal University of Technology, Akure (FUTA)",
  department: "",
  qualification: "",
  courseCode: "",
  authors: "Okereke David Chidozie",
  supervisor: "",
  lecturer: "",
  myContribution: "",
  completionDate: "2026",
  status: "Draft",
  publishState: "draft",
  isPrivate: true,
  verificationTier: "Extracted from Research Document",
  abstract: "",
  plainSummary: "",
  researchProblem: "",
  objectives: [],
  methodology: "",
  tools: [],
  keyFindings: [],
  contribution: "",
  driveUrl: "",
});

const emptyNewCertification = (): CertificationItem => ({
  id: `cert-${Date.now()}`,
  title: "",
  issuer: "",
  year: "2026",
  status: "Completed",
  domain: "Software & Web",
  publishState: "published",
  imageUrl: "",
  credentialUrl: "",
  description: "",
});

const emptyNewInsight = (): PortfolioInsight => ({
  id: `insight-${Date.now()}`,
  title: "",
  kind: "Article",
  publishState: "draft",
  summary: "",
  body: "",
  tags: [],
});

const VERIFICATION_TIERS: VerificationTier[] = [
  "User-Confirmed",
  "Independently Verified",
  "Extracted from Research Document",
  "Under Active Development",
  "Awaiting Evidence",
];

export default function AdminStudio({
  user,
  isAdmin,
  firestoreOnline,
  allProjects,
  allResearch,
  allCertifications,
  allInsights,
  editableProfile,
  onSignIn,
  onSignOut,
  getAdminIdToken,
  onSaveProject,
  onDeleteProject,
  onSaveResearch,
  onDeleteResearch,
  onSaveCertification,
  onDeleteCertification,
  onSaveProfile,
  onSaveInsight,
  onDeleteInsight,
  onSeedCatalog,
  onBackToPortfolio,
}: AdminStudioProps) {
  const [tab, setTab] = useState<AdminTab>("checklist");
  const [busy, setBusy] = useState(false);

  // Project editing state
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    allProjects[0]?.id || ""
  );
  const [editingProject, setEditingProject] = useState<ProjectCaseStudy>(
    allProjects[0] || emptyNewProject()
  );

  // Media manager state
  const [mediaProjectId, setMediaProjectId] = useState<string>(
    allProjects[0]?.id || ""
  );
  const [externalImageUrl, setExternalImageUrl] = useState("");
  const [newMediaKind, setNewMediaKind] =
    useState<ProjectMediaItem["kind"]>("desktop");
  const [newMediaCaption, setNewMediaCaption] = useState("");
  const [newMediaAlt, setNewMediaAlt] = useState("");
  const [pendingUploadUrl, setPendingUploadUrl] = useState<string | null>(null);
  const [imageAnalysis, setImageAnalysis] =
    useState<ImageAnalysisResult | null>(null);
  const [analyzingImage, setAnalyzingImage] = useState(false);

  // Certifications editing state
  const [editingCert, setEditingCert] = useState<CertificationItem>(
    allCertifications[0] || emptyNewCertification()
  );

  // Research & Insights editing state
  const [editingResearch, setEditingResearch] = useState<ResearchItem>(
    allResearch[0] || emptyNewResearch()
  );
  const [editingInsight, setEditingInsight] = useState<PortfolioInsight>(
    allInsights[0] || emptyNewInsight()
  );

  // Profile editing state
  const [profileForm, setProfileForm] =
    useState<EditableProfileData>(editableProfile);

  useEffect(() => {
    setProfileForm(editableProfile);
  }, [editableProfile]);

  // AI Assistant state
  const [aiTask, setAiTask] = useState<AdminAiTask>("portfolio-reviewer");
  const [aiInput, setAiInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiOutput, setAiOutput] = useState<AdminAiResponse | null>(null);

  const handleSelectProjectForEdit = (p: ProjectCaseStudy) => {
    setSelectedProjectId(p.id);
    setEditingProject({ ...p });
  };

  const handleSignInClick = async () => {
    try {
      setBusy(true);
      await onSignIn();
      toast.success("Signed in with Google.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Google Sign-In failed.");
    } finally {
      setBusy(false);
    }
  };

  if (!user) {
    return (
      <section className="min-h-[80vh] py-16 px-6 bg-[#FAF8F5] dark:bg-[#090B0E]">
        <div className="max-w-lg mx-auto rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-8 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono-nums font-semibold text-[#1D4ED8] dark:text-blue-400">
              <Lock className="w-3.5 h-3.5" />
              <span>Verified Portfolio Owner Access</span>
            </div>
            <h1 className="font-display text-2xl font-bold text-[#111315] dark:text-white">
              Admin Portfolio &amp; AI Studio
            </h1>
            <p className="text-sm text-[#525866] dark:text-zinc-300 leading-relaxed">
              Sign in with Google using the verified portfolio owner account to upload
              product screenshots, manage visual certifications, attach Google Drive
              research links, and use the AI Portfolio Manager.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={busy}
              onClick={handleSignInClick}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
            >
              {busy && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>Sign in with Google</span>
            </button>
            <button
              type="button"
              onClick={onBackToPortfolio}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold border border-stone-300 dark:border-zinc-700 rounded-lg cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Public Site</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (!isAdmin) {
    return (
      <section className="min-h-[80vh] py-16 px-6 bg-[#FAF8F5] dark:bg-[#090B0E]">
        <div className="max-w-lg mx-auto rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-8 space-y-5">
          <h1 className="font-display text-xl font-bold text-[#111315] dark:text-white">
            Administrator Verification Required
          </h1>
          <p className="text-sm text-[#525866] dark:text-zinc-300">
            Currently signed in as{" "}
            <strong className="text-[#111315] dark:text-white">
              {user.email}
            </strong>
            . Portfolio CMS edits and AI admin endpoints are restricted to the
            verified portfolio owner account.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onSignOut()}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#111315] dark:bg-zinc-800 rounded-lg cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
            <button
              type="button"
              onClick={onBackToPortfolio}
              className="px-4 py-2 text-xs font-semibold border border-stone-300 dark:border-zinc-700 rounded-lg cursor-pointer"
            >
              Back to Portfolio
            </button>
          </div>
        </div>
      </section>
    );
  }

  const mediaProject =
    allProjects.find((p) => p.id === mediaProjectId) || allProjects[0];

  const projectsMissingScreenshots = allProjects.filter(
    (p) => !p.gallery || p.gallery.length === 0
  );
  const draftProjects = allProjects.filter((p) => p.publishState === "draft");
  const researchMissingLinks = allResearch.filter(
    (r) => !sanitizeSafeHref(r.driveUrl)
  );
  const certsMissingScans = allCertifications.filter(
    (c) => !sanitizeSafeImageSrc(c.imageUrl)
  );

  const handleCertImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setBusy(true);
      const token = await getAdminIdToken();
      const formData = new FormData();
      formData.append("image", file);
      const resp = await fetch("/api/media/upload", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const data = (await resp.json()) as { url?: string; error?: string };
      if (!resp.ok || !data.url) {
        throw new Error(data.error || "Certificate upload failed.");
      }
      setEditingCert((prev) => ({ ...prev, imageUrl: data.url }));
      toast.success("Certificate scan uploaded! Click Save Certificate to publish.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload error.");
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  };

  const handleSeedCatalog = async () => {
    try {
      setBusy(true);
      await onSeedCatalog();
      toast.success("Synced portfolio catalog to Firestore.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to sync catalog.");
    } finally {
      setBusy(false);
    }
  };

  const handleSaveProjectForm = async () => {
    if (!editingProject.title.trim() || !editingProject.summary.trim()) {
      toast.error("Project title and summary are required.");
      return;
    }
    try {
      setBusy(true);
      const links: { label: string; url: string }[] = [];
      if (sanitizeSafeHref(editingProject.liveUrl)) {
        links.push({
          label: editingProject.secondaryUrl ? "Visit .ng Platform" : "Visit Live Product",
          url: editingProject.liveUrl!.trim(),
        });
      }
      if (sanitizeSafeHref(editingProject.secondaryUrl)) {
        links.push({
          label: "Original Platform (.com)",
          url: editingProject.secondaryUrl!.trim(),
        });
      }
      await onSaveProject({ ...editingProject, links });
      toast.success(`Saved "${editingProject.title}" (${editingProject.publishState}).`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setBusy(false);
    }
  };

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setBusy(true);
      const token = await getAdminIdToken();
      const formData = new FormData();
      formData.append("image", file);
      const resp = await fetch("/api/media/upload", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const data = (await resp.json()) as { url?: string; error?: string };
      if (!resp.ok || !data.url) {
        throw new Error(data.error || "Upload failed.");
      }
      setPendingUploadUrl(data.url);
      setImageAnalysis(null);
      setNewMediaCaption(file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " "));
      setNewMediaAlt(`${mediaProject?.title || "Project"} screenshot`);
      toast.success("Image uploaded! Run AI Analysis or confirm adding to gallery.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Image upload error.");
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  };

  const handleRunImageAnalysis = async () => {
    if (!pendingUploadUrl) return;
    try {
      setAnalyzingImage(true);
      const token = await getAdminIdToken();
      const resp = await fetch("/api/ai/admin/analyze-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          imageUrl: pendingUploadUrl,
          projectTitles: allProjects.map((p) => ({ id: p.id, title: p.title })),
        }),
      });
      const data = (await resp.json()) as ImageAnalysisResult & { error?: string };
      if (!resp.ok) {
        throw new Error(data.error || "Image analysis unavailable.");
      }
      setImageAnalysis(data);
      if (data.suggestedCaption) setNewMediaCaption(data.suggestedCaption);
      if (data.suggestedAltText) setNewMediaAlt(data.suggestedAltText);
      const validKinds: ProjectMediaItem["kind"][] = [
        "cover",
        "desktop",
        "mobile",
        "dashboard",
        "architecture",
        "before-after",
      ];
      if (validKinds.includes(data.screenshotType as ProjectMediaItem["kind"])) {
        setNewMediaKind(data.screenshotType as ProjectMediaItem["kind"]);
      }
      toast.success("AI image classification ready for your review.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Image analysis failed.");
    } finally {
      setAnalyzingImage(false);
    }
  };

  const handleAttachMediaToProject = async (urlToAttach: string) => {
    if (!mediaProject) return;
    const safeSrc = sanitizeSafeImageSrc(urlToAttach);
    if (!safeSrc) {
      toast.error("Please supply a valid https:// or uploaded /uploads/ image URL.");
      return;
    }
    try {
      setBusy(true);
      const existing = mediaProject.gallery || [];
      const nextItem: ProjectMediaItem = {
        id: `media-${Date.now()}`,
        url: safeSrc,
        caption: newMediaCaption.trim() || `${mediaProject.title} screenshot`,
        altText: newMediaAlt.trim() || `${mediaProject.title} interface preview`,
        kind: newMediaKind,
        isFeatured: existing.length === 0,
        order: existing.length,
      };
      await onSaveProject({
        ...mediaProject,
        isConceptualMockup: false,
        gallery: [...existing, nextItem],
      });
      setPendingUploadUrl(null);
      setExternalImageUrl("");
      setNewMediaCaption("");
      setNewMediaAlt("");
      setImageAnalysis(null);
      toast.success(`Added screenshot to ${mediaProject.title}.`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save screenshot.");
    } finally {
      setBusy(false);
    }
  };

  const handleUpdateProjectGallery = async (
    project: ProjectCaseStudy,
    nextGallery: ProjectMediaItem[]
  ) => {
    try {
      setBusy(true);
      await onSaveProject({
        ...project,
        isConceptualMockup: nextGallery.length === 0,
        gallery: nextGallery.map((g, idx) => ({ ...g, order: idx })),
      });
      toast.success("Gallery updated.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update gallery.");
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteGalleryItem = async (
    project: ProjectCaseStudy,
    item: ProjectMediaItem
  ) => {
    try {
      setBusy(true);
      if (item.url.startsWith("/uploads/")) {
        const filename = item.url.replace("/uploads/", "");
        const token = await getAdminIdToken();
        await fetch(`/api/media/${encodeURIComponent(filename)}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      const next = (project.gallery || []).filter((g) => g.id !== item.id);
      await handleUpdateProjectGallery(project, next);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete media.");
    } finally {
      setBusy(false);
    }
  };

  const handleRunAiAssistant = async () => {
    try {
      setAiLoading(true);
      setAiOutput(null);
      const token = await getAdminIdToken();
      const resp = await fetch("/api/ai/admin/assist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          task: aiTask,
          input: aiInput,
          portfolioSnapshot: {
            profile: editableProfile,
            projects: allProjects.map((p) => ({
              id: p.id,
              title: p.title,
              status: p.status,
              publishState: p.publishState,
              category: p.category,
              screenshotsCount: (p.gallery || []).length,
              liveUrl: p.liveUrl || "",
              repoUrl: p.repoUrl || "",
              missingVerificationItems: p.missingVerificationItems || [],
            })),
            research: allResearch.map((r) => ({
              id: r.id,
              title: r.title,
              status: r.status,
              publishState: r.publishState,
              isPrivate: r.isPrivate,
              hasDriveUrl: Boolean(r.driveUrl),
              missingFlag: r.missingFlag || "",
            })),
          },
        }),
      });
      const data = (await resp.json()) as AdminAiResponse & { error?: string };
      if (!resp.ok) {
        throw new Error(data.error || "AI assistant request failed.");
      }
      setAiOutput(data);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "AI assistant failed.");
    } finally {
      setAiLoading(false);
    }
  };

  const handleSaveAiOutputAsDraft = async () => {
    if (!aiOutput) return;
    try {
      setBusy(true);
      if (
        (aiTask === "project-writer" || aiTask === "onboarding") &&
        aiOutput.structuredDraft?.title
      ) {
        const draft: ProjectCaseStudy = {
          ...emptyNewProject(),
          id: `draft-${Date.now()}`,
          title: aiOutput.structuredDraft.title,
          subtitle: aiOutput.structuredDraft.subtitle || "AI-assisted draft pending owner review",
          category: (aiOutput.structuredDraft.category as ProjectCategory) || "Software Development",
          summary: aiOutput.structuredDraft.summary || aiOutput.markdownResponse.slice(0, 300),
          overview: aiOutput.structuredDraft.overview || aiOutput.markdownResponse,
          problemStatement: aiOutput.structuredDraft.problemStatement || "Verify problem statement",
          designApproach: aiOutput.structuredDraft.designApproach || "Verify design approach",
          role: aiOutput.structuredDraft.role || "Developer & Designer",
          technologies: aiOutput.structuredDraft.technologies || [],
          publishState: "draft",
        };
        await onSaveProject(draft);
        toast.success(`Saved "${draft.title}" as a Project DRAFT in Firestore.`);
        return;
      }

      if (aiTask === "research-parser" && aiOutput.structuredDraft?.title) {
        const resDraft: ResearchItem = {
          ...emptyNewResearch(),
          id: `research-draft-${Date.now()}`,
          title: aiOutput.structuredDraft.title,
          plainSummary: aiOutput.structuredDraft.summary || aiOutput.markdownResponse.slice(0, 300),
          abstract: aiOutput.structuredDraft.overview || aiOutput.markdownResponse,
          researchProblem: aiOutput.structuredDraft.problemStatement || "",
          methodology: aiOutput.structuredDraft.designApproach || "",
          tools: aiOutput.structuredDraft.technologies || [],
          publishState: "draft",
          isPrivate: true,
        };
        await onSaveResearch(resDraft);
        toast.success(`Saved "${resDraft.title}" as a PRIVATE Research Draft.`);
        return;
      }

      const insightDraft: PortfolioInsight = {
        id: `insight-draft-${Date.now()}`,
        title: aiOutput.headline || "AI Portfolio Draft",
        kind:
          aiTask === "content-writer"
            ? "LinkedIn Draft"
            : aiTask === "portfolio-reviewer" || aiTask === "career-positioning"
              ? "AI Review"
              : "Article",
        publishState: "draft",
        summary: aiOutput.structuredDraft?.seoDescription || "Drafted via AI Portfolio Assistant",
        body: aiOutput.structuredDraft?.linkedinCopy || aiOutput.markdownResponse,
        tags: [aiTask],
      };
      await onSaveInsight(insightDraft);
      toast.success("Saved AI output as a Draft Insight (not auto-published).");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to save draft.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="min-h-screen py-10 px-4 sm:px-6 bg-[#FAF8F5] dark:bg-[#090B0E]">
      <div className="max-w-[1200px] mx-auto space-y-6">
        {/* Top Admin Control Header */}
        <div className="rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-nums text-[#525866] dark:text-zinc-400">
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                Verified Admin: {user.email}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Firestore: {firestoreOnline ? "Connected" : "Offline Cache"}
              </span>
            </div>
            <h1 className="font-display text-2xl font-bold text-[#111315] dark:text-white mt-1">
              Portfolio Management &amp; AI Studio
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={busy}
              onClick={handleSeedCatalog}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
            >
              <Database className="w-3.5 h-3.5" />
              <span>Sync Initial Catalog to Firestore</span>
            </button>
            <button
              type="button"
              onClick={onBackToPortfolio}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-stone-300 dark:border-zinc-700 rounded-lg cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Public Site</span>
            </button>
            <button
              type="button"
              onClick={() => onSignOut()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-stone-300 dark:border-zinc-700 rounded-lg cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "checklist", label: "Checklist & Audit" },
              { id: "projects", label: "Projects & UX" },
              { id: "media", label: "Media Manager" },
              { id: "certifications", label: "Certifications" },
              { id: "research", label: "Research & Insights" },
              { id: "profile", label: "Profile & Bio" },
              { id: "ai-assistant", label: "AI Portfolio Assistant" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                tab === item.id
                  ? "bg-[#1D4ED8] border-[#1D4ED8] text-white"
                  : "bg-white dark:bg-[#11141A] border-stone-200 dark:border-zinc-800 text-[#525866] dark:text-zinc-300"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* TAB 1: CHECKLIST & AUDIT (5-Tier Verification Classification) */}
        {tab === "checklist" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="p-4 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A]">
                <div className="text-xs text-[#525866] dark:text-zinc-400">
                  Total Projects
                </div>
                <div className="font-display text-2xl font-bold mt-1">
                  {allProjects.length}
                </div>
                <div className="text-[11px] text-[#525866] dark:text-zinc-400">
                  {draftProjects.length} Drafts
                </div>
              </div>
              <div className="p-4 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A]">
                <div className="text-xs text-[#525866] dark:text-zinc-400">
                  Missing Screenshots
                </div>
                <div className="font-display text-2xl font-bold text-amber-600 mt-1">
                  {projectsMissingScreenshots.length}
                </div>
                <div className="text-[11px] text-[#525866] dark:text-zinc-400">
                  Upload in Media Manager
                </div>
              </div>
              <div className="p-4 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A]">
                <div className="text-xs text-[#525866] dark:text-zinc-400">
                  Research Missing Drive
                </div>
                <div className="font-display text-2xl font-bold text-amber-600 mt-1">
                  {researchMissingLinks.length}
                </div>
                <div className="text-[11px] text-[#525866] dark:text-zinc-400">
                  Attach in Research Tab
                </div>
              </div>
              <div className="p-4 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A]">
                <div className="text-xs text-[#525866] dark:text-zinc-400">
                  Certs Missing Scans
                </div>
                <div className="font-display text-2xl font-bold text-amber-600 mt-1">
                  {certsMissingScans.length}
                </div>
                <div className="text-[11px] text-[#525866] dark:text-zinc-400">
                  Upload in Certifications Tab
                </div>
              </div>
              <div className="p-4 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A]">
                <div className="text-xs text-[#525866] dark:text-zinc-400">
                  Insights &amp; Drafts
                </div>
                <div className="font-display text-2xl font-bold mt-1">
                  {allInsights.length}
                </div>
                <div className="text-[11px] text-[#525866] dark:text-zinc-400">
                  {allInsights.filter((i) => i.publishState === "draft").length} Pending Review
                </div>
              </div>
            </div>

            {/* 5-Tier Verification Audit */}
            <div className="rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-display font-bold text-[#111315] dark:text-white">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>5-Tier Portfolio Verification Classification &amp; Audit</span>
                </div>
                <span className="text-[11px] font-mono-nums text-[#525866] dark:text-zinc-400">
                  User-Confirmed · Independently Verified · Research Doc · Active Dev · Awaiting Evidence
                </span>
              </div>

              <div className="space-y-5">
                {VERIFICATION_TIERS.map((tier) => {
                  const tierItems = DISCREPANCIES_AUDIT.filter(
                    (item) => item.tier === tier
                  );
                  if (tierItems.length === 0) return null;
                  const tierColor =
                    tier === "User-Confirmed" || tier === "Independently Verified"
                      ? "text-emerald-700 dark:text-emerald-400"
                      : tier === "Extracted from Research Document" ||
                          tier === "Under Active Development"
                        ? "text-[#1D4ED8] dark:text-blue-400"
                        : "text-amber-700 dark:text-amber-400";

                  return (
                    <div
                      key={tier}
                      className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015] p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-stone-200 dark:border-zinc-800 pb-2">
                        <span className={`font-mono-nums text-xs font-bold ${tierColor}`}>
                          {tier}
                        </span>
                        <span className="font-mono-nums text-[11px] text-[#525866] dark:text-zinc-400">
                          {tierItems.length} item{tierItems.length === 1 ? "" : "s"}
                        </span>
                      </div>

                      <div className="divide-y divide-stone-200/80 dark:divide-zinc-800/80">
                        {tierItems.map((item) => (
                          <div key={item.topic} className="py-2.5 first:pt-0 last:pb-0 space-y-1 text-xs">
                            <div className="font-semibold text-[#111315] dark:text-white">
                              {item.topic}
                            </div>
                            <div className="text-[#525866] dark:text-zinc-400">
                              {item.sourcesFound} · Current: {item.currentDisplay}
                            </div>
                            <div className="font-medium text-[#1D4ED8] dark:text-blue-400">
                              Next Action: {item.actionNeeded}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PROJECTS & UX EDITOR */}
        {tab === "projects" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Project Selector List */}
            <div className="lg:col-span-4 rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-4 space-y-3 h-fit">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-sm">Projects ({allProjects.length})</h2>
                <button
                  type="button"
                  onClick={() => setEditingProject(emptyNewProject())}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-[#1D4ED8] rounded-lg cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New</span>
                </button>
              </div>
              <div className="space-y-1.5 max-h-[540px] overflow-y-auto">
                {allProjects.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleSelectProjectForEdit(p)}
                    className={`w-full text-left p-2.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                      editingProject.id === p.id
                        ? "border-[#1D4ED8] bg-blue-50/50 dark:bg-blue-950/20"
                        : "border-stone-200 dark:border-zinc-800 hover:border-stone-300"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#111315] dark:text-white truncate">
                        {p.title}
                      </span>
                      <span
                        className={`font-mono-nums text-[10px] ${
                          p.publishState === "draft"
                            ? "text-amber-600"
                            : "text-emerald-700 dark:text-emerald-400"
                        }`}
                      >
                        {p.publishState}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#525866] dark:text-zinc-400 truncate">
                      {p.status} · {(p.gallery || []).length} screens
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Project Editor Form */}
            <div className="lg:col-span-8 rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-6 space-y-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-200 dark:border-zinc-800">
                <h2 className="font-display font-bold text-base">
                  {selectedProjectId === editingProject.id ? "Edit Project Case Study" : "Create New Project"}
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleSaveProjectForm}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Project</span>
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={async () => {
                      await onDeleteProject(editingProject.id);
                      toast.success("Deleted project from Firestore.");
                      setEditingProject(allProjects[0] || emptyNewProject());
                    }}
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-red-600 border border-red-200 dark:border-red-900/50 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1">
                  <span className="font-semibold">Title</span>
                  <input
                    type="text"
                    value={editingProject.title}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, title: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold">Subtitle</span>
                  <input
                    type="text"
                    value={editingProject.subtitle}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, subtitle: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>

                <label className="space-y-1">
                  <span className="font-semibold">Portfolio Section</span>
                  <select
                    value={editingProject.portfolioSection}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        portfolioSection: e.target.value as PortfolioSection,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  >
                    <option value="live">Live Products</option>
                    <option value="business-infra">Business Technology &amp; Infra</option>
                    <option value="under-development">Under Development</option>
                    <option value="ux-prototype">UX/UI Prototypes</option>
                    <option value="concept">Concept</option>
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="font-semibold">Category</span>
                  <select
                    value={editingProject.category}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        category: e.target.value as ProjectCategory,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  >
                    <option value="AI and Intelligent Applications">AI and Intelligent Applications</option>
                    <option value="Software Development">Software Development</option>
                    <option value="EdTech">EdTech</option>
                    <option value="FinTech">FinTech</option>
                    <option value="SaaS and Business Applications">SaaS and Business Applications</option>
                    <option value="Product Design">Product Design</option>
                    <option value="UX/UI Prototypes">UX/UI Prototypes</option>
                    <option value="Business Technology">Business Technology</option>
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="font-semibold">Project Status</span>
                  <select
                    value={editingProject.status}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        status: e.target.value as ProjectStatus,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  >
                    <option value="Live">Live</option>
                    <option value="In Development">In Development</option>
                    <option value="Prototype">Prototype</option>
                    <option value="Research Completed">Research Completed</option>
                    <option value="Concept">Concept</option>
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="font-semibold">Publish State</span>
                  <select
                    value={editingProject.publishState}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        publishState: e.target.value as "published" | "draft",
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  >
                    <option value="published">Published (Visible on Public Site)</option>
                    <option value="draft">Draft (Hidden from Public)</option>
                  </select>
                </label>

                <label className="space-y-1">
                  <span className="font-semibold">Live URL</span>
                  <input
                    type="url"
                    value={editingProject.liveUrl || ""}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, liveUrl: e.target.value })
                    }
                    placeholder="https://..."
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>

                <label className="space-y-1">
                  <span className="font-semibold">GitHub Repository URL</span>
                  <input
                    type="url"
                    value={editingProject.repoUrl || ""}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, repoUrl: e.target.value })
                    }
                    placeholder="https://github.com/Docziet/..."
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>

                <label className="space-y-1">
                  <span className="font-semibold">Prototype URL (Figma)</span>
                  <input
                    type="url"
                    value={editingProject.prototypeUrl || ""}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, prototypeUrl: e.target.value })
                    }
                    placeholder="https://www.figma.com/..."
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>

                <label className="space-y-1">
                  <span className="font-semibold">Gallery Layout Style</span>
                  <select
                    value={editingProject.layoutStyle}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        layoutStyle: e.target.value as GalleryLayoutStyle,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  >
                    <option value="hero-split">Hero Showcase + Thumbnails</option>
                    <option value="laptop-mobile">Desktop + Mobile Pair</option>
                    <option value="before-after">Before &amp; After Comparison</option>
                    <option value="editorial-gallery">Editorial Multi-Screen Grid</option>
                  </select>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="font-semibold">Technologies (comma-separated)</span>
                <input
                  type="text"
                  value={(editingProject.technologies || []).join(", ")}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      technologies: e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                />
              </label>

              <label className="block space-y-1">
                <span className="font-semibold">Summary</span>
                <textarea
                  rows={2}
                  value={editingProject.summary}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, summary: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                />
              </label>

              <label className="block space-y-1">
                <span className="font-semibold">Case Study Overview</span>
                <textarea
                  rows={3}
                  value={editingProject.overview}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, overview: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1">
                  <span className="font-semibold">Problem Statement</span>
                  <textarea
                    rows={3}
                    value={editingProject.problemStatement}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        problemStatement: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="font-semibold">Design &amp; Engineering Approach</span>
                  <textarea
                    rows={3}
                    value={editingProject.designApproach}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        designApproach: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: MEDIA MANAGER + AI IMAGE ORGANIZATION */}
        {tab === "media" && mediaProject && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-6 space-y-5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display font-bold text-base">
                    Project Screenshot &amp; Media Manager
                  </h2>
                  <p className="text-[#525866] dark:text-zinc-400 mt-0.5">
                    Upload screenshots, analyze &amp; categorize them with Gemini, reorder, set featured cover, or switch gallery layout.
                  </p>
                </div>

                <select
                  value={mediaProject.id}
                  onChange={(e) => {
                    setMediaProjectId(e.target.value);
                    setPendingUploadUrl(null);
                    setImageAnalysis(null);
                  }}
                  aria-label="Select project for media management"
                  className="px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015] font-semibold"
                >
                  {allProjects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} ({(p.gallery || []).length} screens)
                    </option>
                  ))}
                </select>
              </div>

              {/* Upload / Add Media Box */}
              <div className="p-4 rounded-xl border border-dashed border-stone-300 dark:border-zinc-700 bg-[#FAF8F5] dark:bg-[#0D1015] space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Screenshot File</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      className="hidden"
                      onChange={handleFileUpload}
                    />
                  </label>

                  <span className="text-[#525866] dark:text-zinc-400">or paste external image URL:</span>
                  <input
                    type="url"
                    value={externalImageUrl}
                    onChange={(e) => setExternalImageUrl(e.target.value)}
                    placeholder="https://..."
                    className="flex-1 min-w-[200px] px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A]"
                  />
                </div>

                {pendingUploadUrl && (
                  <div className="p-4 rounded-xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                    <div className="md:col-span-4 rounded-lg overflow-hidden border border-stone-200 dark:border-zinc-800">
                      <img
                        src={pendingUploadUrl}
                        alt="Uploaded preview"
                        className="w-full h-40 object-cover object-top"
                      />
                    </div>
                    <div className="md:col-span-8 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          Ready to attach to {mediaProject.title}
                        </span>
                        <button
                          type="button"
                          disabled={analyzingImage}
                          onClick={handleRunImageAnalysis}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#1D4ED8] text-[#1D4ED8] dark:text-blue-400 font-semibold cursor-pointer"
                        >
                          {analyzingImage ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Sparkles className="w-3.5 h-3.5" />
                          )}
                          <span>Analyze Screenshot with AI</span>
                        </button>
                      </div>

                      {imageAnalysis && (
                        <div className="p-3 rounded-lg bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 space-y-1">
                          <div>
                            <strong>AI Suggestion:</strong> {imageAnalysis.screenshotType} · Slot:{" "}
                            {imageAnalysis.suggestedGallerySlot}
                          </div>
                          <div className="text-[#525866] dark:text-zinc-300">
                            {imageAnalysis.confidenceNote}
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <select
                          value={newMediaKind}
                          onChange={(e) =>
                            setNewMediaKind(e.target.value as ProjectMediaItem["kind"])
                          }
                          className="px-2.5 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                        >
                          <option value="cover">Homepage / Featured Cover</option>
                          <option value="desktop">Desktop Responsive UI</option>
                          <option value="mobile">Mobile App / Responsive UI</option>
                          <option value="dashboard">Dashboard Screen</option>
                          <option value="architecture">Feature / Architecture Screen</option>
                          <option value="before-after">UX Prototype / Wireframe / Comparison</option>
                        </select>
                        <input
                          type="text"
                          value={newMediaCaption}
                          onChange={(e) => setNewMediaCaption(e.target.value)}
                          placeholder="Caption"
                          className="px-2.5 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                        />
                        <input
                          type="text"
                          value={newMediaAlt}
                          onChange={(e) => setNewMediaAlt(e.target.value)}
                          placeholder="Accessible alt text"
                          className="px-2.5 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                        />
                      </div>

                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleAttachMediaToProject(pendingUploadUrl)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg cursor-pointer"
                      >
                        <ImagePlus className="w-3.5 h-3.5" />
                        <span>Confirm &amp; Add to Gallery</span>
                      </button>
                    </div>
                  </div>
                )}

                {!pendingUploadUrl && externalImageUrl.trim() && (
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                    <select
                      value={newMediaKind}
                      onChange={(e) =>
                        setNewMediaKind(e.target.value as ProjectMediaItem["kind"])
                      }
                      className="px-2.5 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A]"
                    >
                      <option value="cover">Homepage / Featured Cover</option>
                      <option value="desktop">Desktop Responsive UI</option>
                      <option value="mobile">Mobile App / Responsive UI</option>
                      <option value="dashboard">Dashboard Screen</option>
                      <option value="architecture">Feature / Architecture Screen</option>
                      <option value="before-after">UX Prototype / Wireframe / Comparison</option>
                    </select>
                    <input
                      type="text"
                      value={newMediaCaption}
                      onChange={(e) => setNewMediaCaption(e.target.value)}
                      placeholder="Caption"
                      className="px-2.5 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A]"
                    />
                    <input
                      type="text"
                      value={newMediaAlt}
                      onChange={(e) => setNewMediaAlt(e.target.value)}
                      placeholder="Accessible alt text"
                      className="px-2.5 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A]"
                    />
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => handleAttachMediaToProject(externalImageUrl)}
                      className="px-3 py-2 text-xs font-semibold text-white bg-[#1D4ED8] rounded-lg cursor-pointer"
                    >
                      Attach External Image
                    </button>
                  </div>
                )}
              </div>

              {/* Current Gallery Grid */}
              {(mediaProject.gallery || []).length === 0 ? (
                <p className="text-[#525866] dark:text-zinc-400 py-4 text-center">
                  No real screenshots uploaded yet for {mediaProject.title}. Currently showing conceptual mockup fallback.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(mediaProject.gallery || []).map((item, idx) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015] overflow-hidden flex flex-col justify-between"
                    >
                      <img
                        src={sanitizeSafeImageSrc(item.url) || ""}
                        alt={item.altText}
                        className="w-full h-36 object-cover object-top"
                      />
                      <div className="p-3 space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-mono-nums">
                          <span className="uppercase text-[#1D4ED8] dark:text-blue-400">
                            {item.kind}
                          </span>
                          {item.isFeatured && (
                            <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                              Featured Cover
                            </span>
                          )}
                        </div>
                        <p className="font-medium text-[#111315] dark:text-white">
                          {item.caption}
                        </p>
                        <div className="flex items-center justify-between gap-1 pt-2 border-t border-stone-200 dark:border-zinc-800">
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              disabled={idx === 0 || busy}
                              onClick={() => {
                                const arr = [...mediaProject.gallery];
                                [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
                                void handleUpdateProjectGallery(mediaProject, arr);
                              }}
                              aria-label="Move screen up"
                              className="p-1.5 rounded border border-stone-200 dark:border-zinc-700 disabled:opacity-40 cursor-pointer"
                            >
                              <ArrowUp className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === mediaProject.gallery.length - 1 || busy}
                              onClick={() => {
                                const arr = [...mediaProject.gallery];
                                [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
                                void handleUpdateProjectGallery(mediaProject, arr);
                              }}
                              aria-label="Move screen down"
                              className="p-1.5 rounded border border-stone-200 dark:border-zinc-700 disabled:opacity-40 cursor-pointer"
                            >
                              <ArrowDown className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => {
                                const arr = mediaProject.gallery.map((g) => ({
                                  ...g,
                                  isFeatured: g.id === item.id,
                                }));
                                void handleUpdateProjectGallery(mediaProject, arr);
                              }}
                              title="Set as featured cover"
                              className="p-1.5 rounded border border-stone-200 dark:border-zinc-700 cursor-pointer"
                            >
                              <Star className="w-3 h-3" />
                            </button>
                          </div>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => handleDeleteGalleryItem(mediaProject, item)}
                            aria-label="Delete screenshot"
                            className="p-1.5 rounded border border-red-200 text-red-600 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3B: VISUAL CERTIFICATIONS MANAGER */}
        {tab === "certifications" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
            <div className="lg:col-span-4 rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-4 space-y-3 h-fit">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-sm inline-flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#1D4ED8]" />
                  <span>Certificates ({allCertifications.length})</span>
                </h2>
                <button
                  type="button"
                  onClick={() => setEditingCert(emptyNewCertification())}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-white bg-[#1D4ED8] rounded-lg cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New</span>
                </button>
              </div>
              <div className="space-y-1.5 max-h-[540px] overflow-y-auto">
                {allCertifications.map((cert) => (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => setEditingCert({ ...cert })}
                    className={`w-full text-left p-2.5 rounded-lg border transition-colors cursor-pointer ${
                      editingCert.id === cert.id
                        ? "border-[#1D4ED8] bg-blue-50/50 dark:bg-blue-950/20"
                        : "border-stone-200 dark:border-zinc-800 hover:border-stone-300"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#111315] dark:text-white truncate">
                        {cert.title}
                      </span>
                      <span className="font-mono-nums text-[10px] text-[#525866] dark:text-zinc-400">
                        {cert.imageUrl ? "Scan Attached" : "No Scan"}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#525866] dark:text-zinc-400 truncate">
                      {cert.issuer} · {cert.year} · {cert.publishState || "published"}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8 rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-200 dark:border-zinc-800">
                <h2 className="font-display font-bold text-base">
                  Upload &amp; Manage Visual Certificate
                </h2>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={async () => {
                      if (!editingCert.title.trim() || !editingCert.issuer.trim()) {
                        toast.error("Certificate title and issuer are required.");
                        return;
                      }
                      try {
                        setBusy(true);
                        await onSaveCertification(editingCert);
                        toast.success(`Saved "${editingCert.title}"`);
                      } catch (err) {
                        toast.error(err instanceof Error ? err.message : "Save failed.");
                      } finally {
                        setBusy(false);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Certificate</span>
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={async () => {
                      try {
                        setBusy(true);
                        if (editingCert.imageUrl?.startsWith("/uploads/")) {
                          const filename = editingCert.imageUrl.replace("/uploads/", "");
                          const token = await getAdminIdToken();
                          await fetch(`/api/media/${encodeURIComponent(filename)}`, {
                            method: "DELETE",
                            headers: { Authorization: `Bearer ${token}` },
                          });
                        }
                        await onDeleteCertification(editingCert.id);
                        toast.success("Certificate deleted.");
                        setEditingCert(allCertifications[0] || emptyNewCertification());
                      } catch (err) {
                        toast.error(err instanceof Error ? err.message : "Delete failed.");
                      } finally {
                        setBusy(false);
                      }
                    }}
                    className="inline-flex items-center gap-1 px-3 py-2 font-semibold text-red-600 border border-red-200 dark:border-red-900/50 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1">
                  <span className="font-semibold">Certificate Title</span>
                  <input
                    type="text"
                    value={editingCert.title}
                    onChange={(e) =>
                      setEditingCert({ ...editingCert, title: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold">Issuing Organization</span>
                  <input
                    type="text"
                    value={editingCert.issuer}
                    onChange={(e) =>
                      setEditingCert({ ...editingCert, issuer: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold">Year / Period</span>
                  <input
                    type="text"
                    value={editingCert.year}
                    onChange={(e) =>
                      setEditingCert({ ...editingCert, year: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold">Domain</span>
                  <select
                    value={editingCert.domain}
                    onChange={(e) =>
                      setEditingCert({
                        ...editingCert,
                        domain: e.target.value as CertificationItem["domain"],
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  >
                    <option value="AI & Data">AI &amp; Data</option>
                    <option value="Design & Product">Design &amp; Product</option>
                    <option value="Software & Web">Software &amp; Web</option>
                    <option value="Systems & Security">Systems &amp; Security</option>
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="font-semibold">Completion Status</span>
                  <select
                    value={editingCert.status}
                    onChange={(e) =>
                      setEditingCert({
                        ...editingCert,
                        status: e.target.value as CertificationItem["status"],
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  >
                    <option value="Completed">Completed</option>
                    <option value="In Progress">In Progress</option>
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="font-semibold">Publish Visibility</span>
                  <select
                    value={editingCert.publishState || "published"}
                    onChange={(e) =>
                      setEditingCert({
                        ...editingCert,
                        publishState: e.target.value as "published" | "draft",
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  >
                    <option value="published">Published (Public Gallery)</option>
                    <option value="draft">Draft (Admin Only)</option>
                  </select>
                </label>
                <label className="space-y-1 sm:col-span-2">
                  <span className="font-semibold">Verification / Credential Link (Optional)</span>
                  <input
                    type="url"
                    value={editingCert.credentialUrl || ""}
                    onChange={(e) =>
                      setEditingCert({ ...editingCert, credentialUrl: e.target.value })
                    }
                    placeholder="https://..."
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>
                <label className="space-y-1 sm:col-span-2">
                  <span className="font-semibold">Short Description</span>
                  <textarea
                    rows={2}
                    value={editingCert.description || ""}
                    onChange={(e) =>
                      setEditingCert({ ...editingCert, description: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>
              </div>

              {/* Certificate Scan Uploader */}
              <div className="p-4 rounded-xl border border-dashed border-stone-300 dark:border-zinc-700 bg-[#FAF8F5] dark:bg-[#0D1015] space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 px-4 py-2 font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Certificate Image</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="hidden"
                      onChange={handleCertImageUpload}
                    />
                  </label>
                  <input
                    type="text"
                    value={editingCert.imageUrl || ""}
                    onChange={(e) =>
                      setEditingCert({ ...editingCert, imageUrl: e.target.value })
                    }
                    placeholder="/uploads/... or https://..."
                    className="flex-1 min-w-[200px] px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A]"
                  />
                  {editingCert.imageUrl && (
                    <button
                      type="button"
                      onClick={() => setEditingCert({ ...editingCert, imageUrl: "" })}
                      className="px-3 py-2 text-red-600 border border-red-200 dark:border-red-900/50 rounded-lg cursor-pointer"
                    >
                      Remove Image
                    </button>
                  )}
                </div>
                {sanitizeSafeImageSrc(editingCert.imageUrl) && (
                  <div className="rounded-lg overflow-hidden border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] max-w-md">
                    <img
                      src={sanitizeSafeImageSrc(editingCert.imageUrl) || ""}
                      alt={editingCert.title || "Certificate preview"}
                      className="w-full aspect-[16/10] object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: RESEARCH & INSIGHTS */}
        {tab === "research" && (
          <div className="space-y-8 text-xs">
            {/* Academic Research Editor */}
            <div className="rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display font-bold text-base">
                  Academic Research &amp; Publications
                </h2>
                <button
                  type="button"
                  onClick={() => setEditingResearch(emptyNewResearch())}
                  className="inline-flex items-center gap-1 px-3 py-1.5 font-semibold text-white bg-[#1D4ED8] rounded-lg cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New Research Entry</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {allResearch.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setEditingResearch({ ...r })}
                    className={`px-3 py-1.5 rounded-lg border cursor-pointer ${
                      editingResearch.id === r.id
                        ? "border-[#1D4ED8] bg-blue-50/50 dark:bg-blue-950/20 font-semibold"
                        : "border-stone-200 dark:border-zinc-800"
                    }`}
                  >
                    {r.title.slice(0, 42)}... ({r.isPrivate ? "Private" : r.publishState})
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <label className="space-y-1 sm:col-span-2">
                  <span className="font-semibold">Research Title</span>
                  <input
                    type="text"
                    value={editingResearch.title}
                    onChange={(e) =>
                      setEditingResearch({ ...editingResearch, title: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold">Classification / Document Type</span>
                  <input
                    type="text"
                    value={editingResearch.classification || ""}
                    onChange={(e) =>
                      setEditingResearch({
                        ...editingResearch,
                        classification: e.target.value,
                      })
                    }
                    placeholder="e.g., B.Tech Group Project / M.Tech Term Paper (Secondary Research)"
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold">Completion Date</span>
                  <input
                    type="text"
                    value={editingResearch.completionDate}
                    onChange={(e) =>
                      setEditingResearch({
                        ...editingResearch,
                        completionDate: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold">Department / School</span>
                  <input
                    type="text"
                    value={editingResearch.department || ""}
                    onChange={(e) =>
                      setEditingResearch({ ...editingResearch, department: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold">Qualification &amp; Course Code</span>
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={editingResearch.qualification || ""}
                      onChange={(e) =>
                        setEditingResearch({
                          ...editingResearch,
                          qualification: e.target.value,
                        })
                      }
                      placeholder="M.Tech IT / B.Tech CS"
                      className="col-span-2 px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                    />
                    <input
                      type="text"
                      value={editingResearch.courseCode || ""}
                      onChange={(e) =>
                        setEditingResearch({
                          ...editingResearch,
                          courseCode: e.target.value,
                        })
                      }
                      placeholder="IFT 807"
                      className="px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                    />
                  </div>
                </label>
                <label className="space-y-1">
                  <span className="font-semibold">Author(s)</span>
                  <input
                    type="text"
                    value={editingResearch.authors || ""}
                    onChange={(e) =>
                      setEditingResearch({ ...editingResearch, authors: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold">Supervisor / Course Lecturer</span>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={editingResearch.supervisor || ""}
                      onChange={(e) =>
                        setEditingResearch({
                          ...editingResearch,
                          supervisor: e.target.value,
                        })
                      }
                      placeholder="Supervisor (if applicable)"
                      className="px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                    />
                    <input
                      type="text"
                      value={editingResearch.lecturer || ""}
                      onChange={(e) =>
                        setEditingResearch({
                          ...editingResearch,
                          lecturer: e.target.value,
                        })
                      }
                      placeholder="Lecturer (if applicable)"
                      className="px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                    />
                  </div>
                </label>
                <label className="space-y-1">
                  <span className="font-semibold">Google Drive Document URL</span>
                  <input
                    type="url"
                    value={editingResearch.driveUrl || ""}
                    onChange={(e) =>
                      setEditingResearch({ ...editingResearch, driveUrl: e.target.value })
                    }
                    placeholder="https://drive.google.com/file/d/..."
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <label className="space-y-1">
                    <span className="font-semibold">Status</span>
                    <select
                      value={editingResearch.status}
                      onChange={(e) =>
                        setEditingResearch({
                          ...editingResearch,
                          status: e.target.value as ResearchItem["status"],
                        })
                      }
                      className="w-full px-2 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                    >
                      <option value="Research Completed">Completed</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Awaiting Publication">Awaiting Pub.</option>
                      <option value="Draft">Draft</option>
                    </select>
                  </label>
                  <label className="space-y-1">
                    <span className="font-semibold">Publish</span>
                    <select
                      value={editingResearch.publishState}
                      onChange={(e) =>
                        setEditingResearch({
                          ...editingResearch,
                          publishState: e.target.value as "published" | "draft",
                        })
                      }
                      className="w-full px-2 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </label>
                  <label className="space-y-1">
                    <span className="font-semibold">Visibility</span>
                    <select
                      value={editingResearch.isPrivate ? "private" : "public"}
                      onChange={(e) =>
                        setEditingResearch({
                          ...editingResearch,
                          isPrivate: e.target.value === "private",
                        })
                      }
                      className="w-full px-2 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                    >
                      <option value="public">Public</option>
                      <option value="private">Private Only</option>
                    </select>
                  </label>
                </div>

                <label className="space-y-1 sm:col-span-2">
                  <span className="font-semibold">Confirmed Individual Contribution</span>
                  <input
                    type="text"
                    value={editingResearch.myContribution || ""}
                    onChange={(e) =>
                      setEditingResearch({
                        ...editingResearch,
                        myContribution: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>

                <label className="space-y-1 sm:col-span-2">
                  <span className="font-semibold">Plain-Language Summary</span>
                  <textarea
                    rows={2}
                    value={editingResearch.plainSummary}
                    onChange={(e) =>
                      setEditingResearch({
                        ...editingResearch,
                        plainSummary: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>

                <label className="space-y-1 sm:col-span-2">
                  <span className="font-semibold">Abstract</span>
                  <textarea
                    rows={3}
                    value={editingResearch.abstract}
                    onChange={(e) =>
                      setEditingResearch({ ...editingResearch, abstract: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={busy}
                  onClick={async () => {
                    await onSaveResearch(editingResearch);
                    toast.success("Saved research record.");
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 font-semibold text-white bg-[#1D4ED8] rounded-lg cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Research</span>
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={async () => {
                    await onDeleteResearch(editingResearch.id);
                    toast.success("Deleted research record.");
                    setEditingResearch(allResearch[0] || emptyNewResearch());
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 font-semibold text-red-600 border border-red-200 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>

            {/* Insights & AI Drafts Editor */}
            <div className="rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-display font-bold text-base">
                  Insights, Articles &amp; Saved AI Drafts
                </h2>
                <button
                  type="button"
                  onClick={() => setEditingInsight(emptyNewInsight())}
                  className="inline-flex items-center gap-1 px-3 py-1.5 font-semibold text-white bg-[#1D4ED8] rounded-lg cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New Insight</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {allInsights.map((ins) => (
                  <button
                    key={ins.id}
                    type="button"
                    onClick={() => setEditingInsight({ ...ins })}
                    className={`px-3 py-1.5 rounded-lg border cursor-pointer ${
                      editingInsight.id === ins.id
                        ? "border-[#1D4ED8] bg-blue-50/50 dark:bg-blue-950/20 font-semibold"
                        : "border-stone-200 dark:border-zinc-800"
                    }`}
                  >
                    {ins.title || "Untitled"} ({ins.publishState})
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="space-y-1 sm:col-span-2">
                  <span className="font-semibold">Title</span>
                  <input
                    type="text"
                    value={editingInsight.title}
                    onChange={(e) =>
                      setEditingInsight({ ...editingInsight, title: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold">Publish State</span>
                  <select
                    value={editingInsight.publishState}
                    onChange={(e) =>
                      setEditingInsight({
                        ...editingInsight,
                        publishState: e.target.value as "published" | "draft",
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  >
                    <option value="draft">Draft (Admin Only)</option>
                    <option value="published">Published (Public)</option>
                  </select>
                </label>
                <label className="space-y-1 sm:col-span-3">
                  <span className="font-semibold">Body</span>
                  <textarea
                    rows={4}
                    value={editingInsight.body}
                    onChange={(e) =>
                      setEditingInsight({ ...editingInsight, body: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                  />
                </label>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={busy}
                  onClick={async () => {
                    await onSaveInsight(editingInsight);
                    toast.success("Saved insight.");
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 font-semibold text-white bg-[#1D4ED8] rounded-lg cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Insight</span>
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={async () => {
                    await onDeleteInsight(editingInsight.id);
                    toast.success("Deleted insight.");
                    setEditingInsight(allInsights[0] || emptyNewInsight());
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 font-semibold text-red-600 border border-red-200 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: PROFILE & BIO */}
        {tab === "profile" && (
          <div className="rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-6 space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-base">
                Editable Portfolio Profile &amp; Positioning
              </h2>
              <button
                type="button"
                disabled={busy}
                onClick={async () => {
                  await onSaveProfile(profileForm);
                  toast.success("Profile updated in Firestore.");
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 font-semibold text-white bg-[#1D4ED8] rounded-lg cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Profile</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-1">
                <span className="font-semibold">Full Name</span>
                <input
                  type="text"
                  value={profileForm.fullName}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, fullName: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                />
              </label>
              <label className="space-y-1">
                <span className="font-semibold">Location</span>
                <input
                  type="text"
                  value={profileForm.location}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, location: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                />
              </label>
              <label className="space-y-1 sm:col-span-2">
                <span className="font-semibold">Availability Banner</span>
                <input
                  type="text"
                  value={profileForm.availability}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, availability: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                />
              </label>
              <label className="space-y-1 sm:col-span-2">
                <span className="font-semibold">Hero Tagline</span>
                <input
                  type="text"
                  value={profileForm.tagline}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, tagline: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                />
              </label>
              <label className="space-y-1 sm:col-span-2">
                <span className="font-semibold">Hero Subheadline</span>
                <textarea
                  rows={2}
                  value={profileForm.subheadline}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, subheadline: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                />
              </label>
              <label className="space-y-1 sm:col-span-2">
                <span className="font-semibold">About Paragraph 1</span>
                <textarea
                  rows={3}
                  value={profileForm.bioPrimary}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, bioPrimary: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                />
              </label>
              <label className="space-y-1 sm:col-span-2">
                <span className="font-semibold">About Paragraph 2</span>
                <textarea
                  rows={3}
                  value={profileForm.bioSecondary}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, bioSecondary: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
                />
              </label>
            </div>
          </div>
        )}

        {/* TAB 6: AI PORTFOLIO ASSISTANT */}
        {tab === "ai-assistant" && (
          <div className="rounded-2xl border border-stone-200 dark:border-zinc-800 bg-white dark:bg-[#11141A] p-6 space-y-5 text-xs">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono-nums font-semibold text-[#1D4ED8] dark:text-blue-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Private AI Portfolio Intelligence (Server-Side Gemini)</span>
              </div>
              <h2 className="font-display font-bold text-lg text-[#111315] dark:text-white mt-1">
                Draft case studies, audit missing proof, parse research, and refine positioning
              </h2>
              <p className="text-[#525866] dark:text-zinc-400 mt-1">
                All generated outputs stay private until you explicitly save them as Drafts or publish them.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "portfolio-reviewer", label: "Portfolio Audit" },
                  { id: "project-writer", label: "AI Project Writer" },
                  { id: "research-parser", label: "Research Parser" },
                  { id: "profile-assistant", label: "Profile & Bio" },
                  { id: "career-positioning", label: "Career Positioning" },
                  { id: "content-writer", label: "Article / LinkedIn Draft" },
                  { id: "onboarding", label: "New Item Onboarding" },
                ] as const
              ).map((modeBtn) => (
                <button
                  key={modeBtn.id}
                  type="button"
                  onClick={() => setAiTask(modeBtn.id)}
                  className={`px-3 py-1.5 rounded-lg border font-semibold cursor-pointer ${
                    aiTask === modeBtn.id
                      ? "bg-[#1D4ED8] border-[#1D4ED8] text-white"
                      : "bg-[#FAF8F5] dark:bg-[#0D1015] border-stone-200 dark:border-zinc-800"
                  }`}
                >
                  {modeBtn.label}
                </button>
              ))}
            </div>

            <textarea
              rows={4}
              value={aiInput}
              onChange={(e) => setAiInput(e.target.value)}
              placeholder={
                aiTask === "project-writer"
                  ? "Paste notes or description for Dwellingly (or a new project): what it does, target users, tech stack, implemented vs upcoming features..."
                  : aiTask === "research-parser"
                    ? "Paste your paper abstract, MAS manuscript notes, or thesis details..."
                    : "Optional instructions or notes for the AI Portfolio Manager..."
              }
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015]"
            />

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={aiLoading}
                onClick={handleRunAiAssistant}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
              >
                {aiLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
                <span>Run AI Assistant</span>
              </button>

              {aiOutput && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleSaveAiOutputAsDraft}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold border border-emerald-600 text-emerald-700 dark:text-emerald-400 rounded-lg cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Save Result as Draft in Firestore</span>
                </button>
              )}
            </div>

            {aiOutput && (
              <div className="p-5 rounded-xl border border-stone-200 dark:border-zinc-800 bg-[#FAF8F5] dark:bg-[#0D1015] space-y-4">
                <h3 className="font-display font-bold text-base text-[#111315] dark:text-white">
                  {aiOutput.headline}
                </h3>
                <div className="text-sm text-[#525866] dark:text-zinc-300 whitespace-pre-line leading-relaxed">
                  {aiOutput.markdownResponse}
                </div>

                {aiOutput.clarifyingQuestions &&
                  aiOutput.clarifyingQuestions.length > 0 && (
                    <div className="p-3.5 rounded-lg bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 space-y-1.5">
                      <div className="font-semibold text-amber-800 dark:text-amber-300">
                        Questions to Verify Before Publishing:
                      </div>
                      <ul className="list-disc pl-5 space-y-1">
                        {aiOutput.clarifyingQuestions.map((q) => (
                          <li key={q}>{q}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                {aiOutput.checklist && aiOutput.checklist.length > 0 && (
                  <div className="space-y-2">
                    <div className="font-semibold text-[#111315] dark:text-white">
                      Action Checklist:
                    </div>
                    <div className="space-y-1.5">
                      {aiOutput.checklist.map((c, idx) => (
                        <div
                          key={`${c.item}-${idx}`}
                          className="p-2.5 rounded-lg bg-white dark:bg-[#11141A] border border-stone-200 dark:border-zinc-800 flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
                          <div>
                            <span className="font-semibold">{c.priority}: </span>
                            <span>{c.item}</span>
                            {c.action && (
                              <div className="text-[#525866] dark:text-zinc-400">
                                {c.action}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
