var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/utils/studentStatus.ts
function isActiveStudent(student) {
  if (!student) return false;
  const raw = (student.status || "").trim().toLowerCase();
  if (!raw || raw === "active") return true;
  return !INACTIVE_STATUSES.has(raw);
}
var INACTIVE_STATUSES;
var init_studentStatus = __esm({
  "src/utils/studentStatus.ts"() {
    INACTIVE_STATUSES = /* @__PURE__ */ new Set([
      "transferred",
      "withdrawn",
      "tc",
      "tc_issued",
      "passed_out",
      "dropped_out",
      "archived",
      "inactive"
    ]);
  }
});

// src/services/websitePublicProjector.ts
var websitePublicProjector_exports = {};
__export(websitePublicProjector_exports, {
  WEBSITE_PAGE_LABELS_BN: () => WEBSITE_PAGE_LABELS_BN,
  computeStableContentHash: () => computeStableContentHash,
  createDefaultWebsiteConfig: () => createDefaultWebsiteConfig,
  projectPublicWebsiteBundle: () => projectPublicWebsiteBundle,
  verifyNoPrivateDataLeakage: () => verifyNoPrivateDataLeakage
});
function createDefaultWebsiteConfig() {
  return {
    publicationStatus: "draft",
    appearance: {
      primaryColor: "#0f4c5c",
      accentColor: "#047857",
      bengaliFont: "Noto Serif Bengali",
      headerStyle: "institutional",
      showEiinInHeader: true,
      showAddressInHeader: true,
      showNoticeTicker: true,
      footerNoteBn: ""
    },
    seo: {
      siteUrl: "",
      metaTitleBn: "",
      metaDescriptionBn: "",
      ogImageUrl: "",
      robotsAllowIndex: true,
      languageCode: "bn-BD"
    },
    enabledPages: {
      home: true,
      about: true,
      messages: true,
      committee: true,
      teachers: true,
      academics: true,
      routines: true,
      notices: true,
      results: true,
      admission: true,
      calendar: true,
      activities: true,
      gallery: true,
      achievements: true,
      contact: true,
      privacy: true,
      accessibility: true
    },
    homeSections: DEFAULT_HOME_SECTIONS.map((s) => ({ ...s })),
    navigation: DEFAULT_NAVIGATION.map((n) => ({ ...n })),
    heroSlides: [],
    narratives: {
      taglineBn: "",
      aboutSummaryBn: "",
      historyBn: "",
      missionBn: "",
      visionBn: "",
      headMessageBn: "",
      chairmanMessageBn: "",
      admissionCircularBn: "",
      admissionSeatInfoBn: "",
      contactHoursBn: "",
      mapEmbedUrl: "",
      socialFacebookUrl: "",
      socialYoutubeUrl: "",
      privacyPolicyBn: "\u098F\u0987 \u0993\u09DF\u09C7\u09AC\u09B8\u09BE\u0987\u099F\u09C7 \u09B6\u09C1\u09A7\u09C1\u09AE\u09BE\u09A4\u09CD\u09B0 \u09AA\u09CD\u09B0\u09A4\u09BF\u09B7\u09CD\u09A0\u09BE\u09A8\u09C7\u09B0 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u0993 \u099C\u09A8\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u0989\u09A8\u09CD\u09AE\u09C1\u0995\u09CD\u09A4 \u09A4\u09A5\u09CD\u09AF \u09AA\u09CD\u09B0\u09A6\u09B0\u09CD\u09B6\u09BF\u09A4 \u09B9\u09DF\u0964 \u09B6\u09BF\u0995\u09CD\u09B7\u09BE\u09B0\u09CD\u09A5\u09C0, \u0985\u09AD\u09BF\u09AD\u09BE\u09AC\u0995 \u09AC\u09BE \u0995\u09B0\u09CD\u09AE\u0995\u09B0\u09CD\u09A4\u09BE-\u0995\u09B0\u09CD\u09AE\u099A\u09BE\u09B0\u09C0\u09A6\u09C7\u09B0 \u0995\u09CB\u09A8\u09CB \u09AC\u09CD\u09AF\u0995\u09CD\u09A4\u09BF\u0997\u09A4 \u09AA\u09B0\u09BF\u099A\u09DF\u09AA\u09A4\u09CD\u09B0 (\u098F\u09A8\u0986\u0987\u09A1\u09BF/\u099C\u09A8\u09CD\u09AE \u09A8\u09BF\u09AC\u09A8\u09CD\u09A7\u09A8), \u0986\u09B0\u09CD\u09A5\u09BF\u0995 \u09AC\u09BE \u09AC\u09CD\u09AF\u09BE\u0982\u0995 \u09B9\u09BF\u09B8\u09BE\u09AC\u09C7\u09B0 \u09A4\u09A5\u09CD\u09AF \u098F\u0996\u09BE\u09A8\u09C7 \u09B8\u0982\u09B0\u0995\u09CD\u09B7\u09A3 \u09AC\u09BE \u09AA\u09CD\u09B0\u0995\u09BE\u09B6 \u0995\u09B0\u09BE \u09B9\u09DF \u09A8\u09BE\u0964",
      accessibilityStatementBn: "\u09AA\u09CD\u09B0\u09A4\u09BF\u09B7\u09CD\u09A0\u09BE\u09A8\u09C7\u09B0 \u098F\u0987 \u0993\u09DF\u09C7\u09AC\u09B8\u09BE\u0987\u099F\u099F\u09BF \u09AC\u09BE\u0982\u09B2\u09BE \u0987\u0989\u09A8\u09BF\u0995\u09CB\u09A1, \u09B8\u09CD\u09AA\u09B7\u09CD\u099F \u09B0\u0999\u09C7\u09B0 \u09AC\u09C8\u09AA\u09B0\u09C0\u09A4\u09CD\u09AF, \u0995\u09C0\u09AC\u09CB\u09B0\u09CD\u09A1 \u09A8\u09C7\u09AD\u09BF\u0997\u09C7\u09B6\u09A8 \u098F\u09AC\u0982 \u09AE\u09CB\u09AC\u09BE\u0987\u09B2-\u09AC\u09BE\u09A8\u09CD\u09A7\u09AC \u0995\u09BE\u09A0\u09BE\u09AE\u09CB \u0985\u09A8\u09C1\u09B8\u09B0\u09A3 \u0995\u09B0\u09C7 \u09AA\u09CD\u09B0\u09B8\u09CD\u09A4\u09C1\u09A4 \u0995\u09B0\u09BE \u09B9\u09DF\u09C7\u099B\u09C7\u0964"
    },
    entityVisibility: {
      publishStaffContactIds: [],
      publishCommitteeContactIds: [],
      showFormerTeachers: true,
      showFormerCommittees: true,
      showStudentStatistics: true,
      showPublishedExamResults: true,
      showCcaClubsAndEvents: true,
      showFeeStructure: false
    },
    notices: [],
    gallery: [],
    achievements: [],
    customPages: [],
    snapshots: [],
    githubDeploy: {
      repoOwner: "",
      repoName: "",
      branch: "main",
      customDomain: "",
      cloudflareProjectName: ""
    },
    updatedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
}
function isDateNotExpired(expiryDate) {
  if (!expiryDate || !expiryDate.trim()) return true;
  const parsed = Date.parse(expiryDate.trim());
  if (Number.isNaN(parsed)) return true;
  const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  return new Date(parsed).toISOString().slice(0, 10) >= today;
}
function computeStableContentHash(input) {
  const json = JSON.stringify(input);
  let h1 = 3735928559 ^ json.length;
  let h2 = 1103547991 ^ json.length;
  for (let i = 0; i < json.length; i++) {
    const ch = json.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ h1 >>> 16, 2246822507) ^ Math.imul(h2 ^ h2 >>> 13, 3266489909);
  h2 = Math.imul(h2 ^ h2 >>> 16, 2246822507) ^ Math.imul(h1 ^ h1 >>> 13, 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
}
function mapPublicStaffMember(s, allowedContactIds, status) {
  const qualificationParts = [
    ...(s.educations || []).map((e) => e.degree).filter(Boolean),
    ...(s.professionalDegrees || []).map((p) => p.degreeName).filter(Boolean)
  ];
  const allowContact = allowedContactIds.has(s.id);
  return {
    id: s.id,
    nameBn: (s.nameBn || s.name || "").trim(),
    nameEn: (s.name || "").trim(),
    staffType: s.staffType === "non_teaching" ? "non_teaching" : "teaching",
    designationBn: (s.designationBn || s.designation || s.role || "").trim(),
    departmentOrSubject: (s.subject || s.department || "").trim() || void 0,
    qualificationSummary: qualificationParts.length > 0 ? Array.from(new Set(qualificationParts)).join(", ") : void 0,
    joiningDate: s.joiningDate || void 0,
    status,
    photoUrl: s.photo || void 0,
    // DENY BY DEFAULT: Professional contact published ONLY when explicitly approved!
    publicContactPhone: allowContact ? (s.mobile || s.contact || "").trim() || void 0 : void 0,
    publicContactEmail: allowContact ? (s.email || "").trim() || void 0 : void 0
  };
}
function projectPublicWebsiteBundle(sources) {
  const {
    institution,
    websiteConfig,
    staff = [],
    managingCommittee,
    managingCommitteesList = [],
    students = [],
    academicClasses = [],
    academicSections = [],
    curriculumMappings = [],
    masterSubjects = [],
    examTerms = [],
    examRoutines = [],
    examResults = [],
    gradingRules = [],
    holidays = [],
    ccaClubs = [],
    ccaEventsCalendar = [],
    feeHeads = []
  } = sources;
  const vis = websiteConfig.entityVisibility;
  const allowedStaffContacts = new Set(vis.publishStaffContactIds || []);
  const allowedCommitteeContacts = new Set(vis.publishCommitteeContactIds || []);
  const addressBnParts = [
    institution.addressBn || institution.address,
    institution.upazilaBn || institution.upazila,
    institution.districtBn || institution.district
  ].filter(Boolean);
  const addressEnParts = [
    institution.address,
    institution.upazila,
    institution.district
  ].filter(Boolean);
  const publicInstitution = {
    name: (institution.name || "").trim(),
    nameBn: (institution.nameBn || institution.name || "").trim(),
    eiin: (institution.eiin || "").trim() || void 0,
    mpoCode: (institution.mpoCode || "").trim() || void 0,
    schoolCode: (institution.schoolCode || "").trim() || void 0,
    established: (institution.established || institution.establishedYear || "").trim() || void 0,
    board: (institution.board || "").trim() || void 0,
    addressBn: Array.from(new Set(addressBnParts)).join(", "),
    addressEn: Array.from(new Set(addressEnParts)).join(", "),
    officialPhone: (institution.mobile || "").trim() || void 0,
    officialEmail: (institution.email || "").trim() || void 0,
    officialWebsite: (institution.website || websiteConfig.seo.siteUrl || "").trim() || void 0,
    logoUrl: (institution.logoUrl || institution.logo || "").trim() || void 0
  };
  const activeStaff = staff.filter((s) => (s.status || "active") === "active" || s.status === "on_leave").map((s) => mapPublicStaffMember(s, allowedStaffContacts, "active"));
  const formerStaff = vis.showFormerTeachers ? staff.filter((s) => s.status === "retired" || s.status === "transferred").map((s) => mapPublicStaffMember(s, allowedStaffContacts, "former")) : [];
  const headStaff = staff.find(
    (s) => (s.status || "active") === "active" && (s.id === institution.headmasterStaffId || s.designationId === "des_head_teacher" || s.designation === "Head Teacher" || s.designationBn === "\u09AA\u09CD\u09B0\u09A7\u09BE\u09A8 \u09B6\u09BF\u0995\u09CD\u09B7\u0995")
  );
  const headName = (headStaff?.nameBn || headStaff?.name || institution.headmasterNameBn || institution.headmasterName || "").trim();
  const headOfInstitution = headName ? {
    nameBn: headName,
    designationBn: (headStaff?.designationBn || headStaff?.designation || institution.headmasterTitleBn || "\u09AA\u09CD\u09B0\u09A7\u09BE\u09A8 \u09B6\u09BF\u0995\u09CD\u09B7\u0995").trim(),
    photoUrl: headStaff?.photo || void 0,
    messageBn: websiteConfig.narratives.headMessageBn.trim() || void 0
  } : void 0;
  const mcCandidates = [];
  const seenMc = /* @__PURE__ */ new Set();
  const pushMc = (mc) => {
    if (!mc || !mc.members || mc.members.length === 0) return;
    const key = mc.id || `mc_${mc.year || "default"}_${mc.titleBn || ""}`;
    if (seenMc.has(key)) return;
    seenMc.add(key);
    mcCandidates.push(mc);
  };
  pushMc(managingCommittee);
  managingCommitteesList.forEach(pushMc);
  const mapCommitteeTerm = (mc, status) => ({
    id: mc.id || `mc_${mc.year || status}`,
    titleBn: (mc.titleBn || "\u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09DF \u09AA\u09B0\u09BF\u099A\u09BE\u09B2\u09A8\u09BE \u09AA\u09B0\u09CD\u09B7\u09A6").trim(),
    year: mc.year || void 0,
    startDate: mc.startDate || void 0,
    endDate: mc.endDate || void 0,
    status,
    members: (mc.members || []).filter((m) => status === "active" ? m.status === "active" && !m.isResigned : true).map((m) => ({
      id: m.id,
      nameBn: (m.nameBn || m.name || "").trim(),
      roleLabelBn: (m.roleTitleBn || m.roleBn || m.roleTitleEn || m.role || "").trim(),
      designation: (m.designation || "").trim() || void 0,
      profession: (m.profession || "").trim() || void 0,
      joiningDate: m.joiningDate || void 0,
      photoUrl: m.photo || void 0,
      // DENY BY DEFAULT: Only publish contact if explicitly approved
      publicContactPhone: allowedCommitteeContacts.has(m.id) ? (m.mobile || m.phone || "").trim() || void 0 : void 0
    }))
  });
  const activeMcRaw = mcCandidates.find((mc) => mc.status === "active");
  const activeCommittee = activeMcRaw ? mapCommitteeTerm(activeMcRaw, "active") : void 0;
  const formerCommittees = vis.showFormerCommittees ? mcCandidates.filter((mc) => mc !== activeMcRaw && mc.status !== "none").map((mc) => mapCommitteeTerm(mc, "former")) : [];
  const presidentMember = activeMcRaw?.members?.find(
    (m) => m.status === "active" && !m.isResigned && (m.role === "president" || (m.roleTitleBn || "").includes("\u09B8\u09AD\u09BE\u09AA\u09A4\u09BF"))
  );
  const chairman = presidentMember ? {
    nameBn: (presidentMember.nameBn || presidentMember.name || "").trim(),
    roleLabelBn: (presidentMember.roleTitleBn || presidentMember.roleBn || "\u09B8\u09AD\u09BE\u09AA\u09A4\u09BF").trim(),
    photoUrl: presidentMember.photo || void 0,
    messageBn: websiteConfig.narratives.chairmanMessageBn.trim() || void 0
  } : void 0;
  const subjectByCode = /* @__PURE__ */ new Map();
  masterSubjects.forEach((s) => {
    subjectByCode.set(s.id, s);
    if (s.code) subjectByCode.set(s.code, s);
  });
  const publicClasses = academicClasses.filter((c) => c.status !== "inactive").sort((a, b) => (a.orderIndex ?? 99) - (b.orderIndex ?? 99)).map((cls) => {
    const secs = academicSections.filter((sec) => !sec.classId || sec.classId === cls.id).map((sec) => (sec.nameBn || sec.name || "").trim()).filter(Boolean);
    const mappedSubjects = curriculumMappings.filter((cm) => cm.classId === cls.id).map((cm) => {
      const ms = subjectByCode.get(cm.subjectCode || cm.code || "");
      return (cm.nameBn || ms?.nameBn || cm.name || ms?.name || "").trim();
    }).filter(Boolean);
    return {
      id: cls.id,
      nameBn: (cls.nameBn || cls.name || "").trim(),
      nameEn: (cls.nameEn || cls.name || "").trim(),
      sectionsBn: Array.from(new Set(secs)),
      subjectsBn: Array.from(new Set(mappedSubjects))
    };
  });
  const examTermById = /* @__PURE__ */ new Map();
  examTerms.forEach((et) => examTermById.set(et.id, et));
  const publicExamRoutines = examRoutines.map((r) => {
    const term = examTermById.get(r.examId);
    return {
      id: r.id,
      examNameBn: (term?.nameBn || term?.name || "\u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE").trim(),
      classNameBn: (r.className || "").trim(),
      subjectNameBn: (r.subjectName || "").trim(),
      examDate: r.examDate,
      startTime: r.startTime || void 0,
      endTime: r.endTime || void 0,
      roomName: r.roomName || r.roomNo || void 0
    };
  });
  const activeStudents = students.filter(isActiveStudent);
  const statsByClassMap = /* @__PURE__ */ new Map();
  academicClasses.forEach((cls) => {
    statsByClassMap.set(cls.id, {
      classId: cls.id,
      classNameBn: (cls.nameBn || cls.name || "").trim(),
      totalStudents: 0,
      maleCount: 0,
      femaleCount: 0,
      otherCount: 0
    });
  });
  let maleTotal = 0;
  let femaleTotal = 0;
  if (vis.showStudentStatistics) {
    activeStudents.forEach((st) => {
      const g = (st.gender || "").toLowerCase();
      const isMale = g === "male" || g === "\u099B\u09BE\u09A4\u09CD\u09B0" || g === "\u09AA\u09C1\u09B0\u09C1\u09B7";
      const isFemale = g === "female" || g === "\u099B\u09BE\u09A4\u09CD\u09B0\u09C0" || g === "\u09AE\u09B9\u09BF\u09B2\u09BE";
      if (isMale) maleTotal++;
      else if (isFemale) femaleTotal++;
      const clsKey = st.classId || st.class || "unassigned";
      if (!statsByClassMap.has(clsKey)) {
        statsByClassMap.set(clsKey, {
          classId: clsKey,
          classNameBn: (st.class || "\u0985\u09A8\u09CD\u09AF\u09BE\u09A8\u09CD\u09AF").trim(),
          totalStudents: 0,
          maleCount: 0,
          femaleCount: 0,
          otherCount: 0
        });
      }
      const bucket = statsByClassMap.get(clsKey);
      bucket.totalStudents++;
      if (isMale) bucket.maleCount++;
      else if (isFemale) bucket.femaleCount++;
      else bucket.otherCount++;
    });
  }
  const studentStats = {
    totalStudents: vis.showStudentStatistics ? activeStudents.length : 0,
    maleTotal,
    femaleTotal,
    byClass: vis.showStudentStatistics ? Array.from(statsByClassMap.values()).filter((s) => s.totalStudents > 0) : []
  };
  const publishedResults = [];
  if (vis.showPublishedExamResults) {
    const publishedTerms = examTerms.filter((t) => t.publicationStatus === "published");
    publishedTerms.forEach((term) => {
      const termResults = examResults.filter((r) => r.examId === term.id);
      if (termResults.length === 0) return;
      const totalExaminees = termResults.length;
      const totalPassed = termResults.filter(
        (r) => r.isPassed === true || r.resultStatus === "Passed"
      ).length;
      const gpa5Count = termResults.filter((r) => Number(r.gpa) >= 5 || r.letterGrade === "A+").length;
      publishedResults.push({
        examId: term.id,
        examNameBn: (term.nameBn || term.name).trim(),
        year: term.year,
        publishedAt: term.publishedAt,
        totalExaminees,
        totalPassed,
        passRatePercent: totalExaminees > 0 ? Math.round(totalPassed / totalExaminees * 1e3) / 10 : 0,
        gpa5Count
      });
    });
  }
  const calendar = [];
  holidays.forEach((h) => {
    calendar.push({
      id: h.id,
      date: h.date,
      titleBn: (h.nameBn || h.name).trim(),
      category: "holiday"
    });
  });
  examTerms.filter((et) => et.startDate).forEach((et) => {
    calendar.push({
      id: `exam_term_${et.id}`,
      date: et.startDate,
      endDate: et.endDate,
      titleBn: (et.nameBn || et.name).trim(),
      category: "exam"
    });
  });
  const staffById = /* @__PURE__ */ new Map();
  staff.forEach((s) => staffById.set(s.id, s));
  const publicClubs = vis.showCcaClubsAndEvents ? ccaClubs.filter((c) => c.status === "active").map((c) => {
    const mod = c.moderatorTeacherId ? staffById.get(c.moderatorTeacherId) : void 0;
    return {
      id: c.id,
      nameBn: (c.nameBn || c.nameEn).trim(),
      motto: c.motto || void 0,
      descriptionBn: c.descriptionBn || void 0,
      moderatorNameBn: mod ? (mod.nameBn || mod.name).trim() : void 0
    };
  }) : [];
  const publicCcaEvents = vis.showCcaClubsAndEvents ? ccaEventsCalendar.filter((ev) => ev.status === "active").map((ev) => ({
    id: ev.id,
    date: ev.startDate,
    endDate: ev.endDate,
    titleBn: (ev.titleBn || ev.titleEn || "\u09B8\u09B9-\u09AA\u09BE\u09A0\u0995\u09CD\u09B0\u09AE\u09BF\u0995 \u0985\u09A8\u09C1\u09B7\u09CD\u09A0\u09BE\u09A8").trim(),
    category: "cca_event",
    venue: ev.venue || void 0
  })) : [];
  publicCcaEvents.forEach((e) => calendar.push(e));
  calendar.sort((a, b) => (a.date || "").localeCompare(b.date || ""));
  const publishedNotices = (websiteConfig.notices || []).filter((n) => n.status === "published" && isDateNotExpired(n.expiryDate)).sort((a, b) => {
    if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
    return (b.publishDate || "").localeCompare(a.publishDate || "");
  }).map((n) => ({
    id: n.id,
    titleBn: n.titleBn.trim(),
    category: n.category,
    summaryBn: n.summaryBn?.trim() || void 0,
    bodyBn: n.bodyBn.trim(),
    publishDate: n.publishDate,
    pinned: n.pinned,
    attachmentUrl: n.attachmentUrl || void 0,
    attachmentName: n.attachmentName || void 0
  }));
  const publishedGallery = (websiteConfig.gallery || []).filter((g) => g.status === "published" && g.consentConfirmed === true && Boolean(g.imageUrl)).sort((a, b) => (b.date || "").localeCompare(a.date || "")).map((g) => ({
    id: g.id,
    titleBn: g.titleBn.trim(),
    category: g.category,
    captionBn: g.captionBn?.trim() || void 0,
    date: g.date,
    imageUrl: g.imageUrl
  }));
  const publishedAchievements = (websiteConfig.achievements || []).filter((a) => a.status === "published").sort((a, b) => (b.year || "").localeCompare(a.year || "")).map((a) => ({
    id: a.id,
    titleBn: a.titleBn.trim(),
    year: a.year.trim(),
    category: a.category,
    descriptionBn: a.descriptionBn.trim()
  }));
  const publicFees = vis.showFeeStructure ? feeHeads.map((f) => ({
    id: f.id,
    nameBn: (f.nameBn || f.name).trim(),
    amountBdt: Math.round((f.defaultAmountMinor || 0) / 100)
  })) : [];
  const publishedCustomPages = (websiteConfig.customPages || []).filter((p) => p.status === "published" && p.slug.trim()).map((p) => ({
    id: p.id,
    slug: p.slug.trim().toLowerCase(),
    titleBn: p.titleBn.trim(),
    bodyBn: p.bodyBn.trim(),
    updatedAt: p.updatedAt
  }));
  const corePayload = {
    schemaVersion: "1.0",
    institution: publicInstitution,
    appearance: websiteConfig.appearance,
    seo: {
      ...websiteConfig.seo,
      metaTitleBn: websiteConfig.seo.metaTitleBn.trim() || publicInstitution.nameBn,
      metaDescriptionBn: websiteConfig.seo.metaDescriptionBn.trim() || websiteConfig.narratives.aboutSummaryBn.trim() || `${publicInstitution.nameBn}${publicInstitution.addressBn ? ` \u2014 ${publicInstitution.addressBn}` : ""}`
    },
    enabledPages: { ...websiteConfig.enabledPages },
    homeSections: [...websiteConfig.homeSections].sort((a, b) => a.order - b.order),
    navigation: [...websiteConfig.navigation].sort((a, b) => a.order - b.order),
    heroSlides: websiteConfig.heroSlides,
    narratives: websiteConfig.narratives,
    headOfInstitution,
    chairman,
    teachers: activeStaff,
    formerTeachers: formerStaff,
    activeCommittee,
    formerCommittees,
    academics: {
      classes: publicClasses,
      gradingScale: (gradingRules || []).map((g) => ({
        grade: g.grade,
        gpa: g.gpa,
        minMarks: g.minMarks,
        maxMarks: g.maxMarks
      }))
    },
    examRoutines: publicExamRoutines,
    studentStats,
    publishedResults,
    calendar,
    coCurricular: {
      clubs: publicClubs,
      events: publicCcaEvents
    },
    notices: publishedNotices,
    gallery: publishedGallery,
    achievements: publishedAchievements,
    fees: publicFees,
    customPages: publishedCustomPages
  };
  return {
    ...corePayload,
    generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    contentHash: computeStableContentHash(corePayload)
  };
}
function verifyNoPrivateDataLeakage(payload, extraForbiddenValues = []) {
  const violations = [];
  const cleanForbiddenValues = extraForbiddenValues.map((v) => (v || "").trim()).filter((v) => v.length >= 6);
  const walk = (node, path3) => {
    if (node === null || node === void 0) return;
    if (typeof node === "string") {
      if (/\b(ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|Bearer\s+[A-Za-z0-9._-]{20,})\b/.test(node)) {
        violations.push(`Secret/token pattern detected at ${path3}`);
      }
      for (const secretVal of cleanForbiddenValues) {
        if (node.includes(secretVal)) {
          violations.push(`Forbidden sensitive value detected at ${path3}`);
        }
      }
      return;
    }
    if (Array.isArray(node)) {
      node.forEach((item, idx) => walk(item, `${path3}[${idx}]`));
      return;
    }
    if (typeof node === "object") {
      for (const [key, val] of Object.entries(node)) {
        const lower = key.toLowerCase();
        if (FORBIDDEN_PUBLIC_KEYS.has(lower)) {
          violations.push(`Forbidden private key "${key}" at ${path3}.${key}`);
        }
        walk(val, `${path3}.${key}`);
      }
    }
  };
  walk(payload, "root");
  return { safe: violations.length === 0, violations };
}
var WEBSITE_PAGE_LABELS_BN, DEFAULT_NAVIGATION, DEFAULT_HOME_SECTIONS, FORBIDDEN_PUBLIC_KEYS;
var init_websitePublicProjector = __esm({
  "src/services/websitePublicProjector.ts"() {
    init_studentStatus();
    WEBSITE_PAGE_LABELS_BN = {
      home: "\u09AA\u09CD\u09B0\u099A\u09CD\u099B\u09A6",
      about: "\u09AA\u09B0\u09BF\u099A\u09BF\u09A4\u09BF \u0993 \u0987\u09A4\u09BF\u09B9\u09BE\u09B8",
      messages: "\u09AC\u09BE\u09A3\u09C0",
      committee: "\u09AA\u09B0\u09BF\u099A\u09BE\u09B2\u09A8\u09BE \u09AA\u09B0\u09CD\u09B7\u09A6",
      teachers: "\u09B6\u09BF\u0995\u09CD\u09B7\u0995 \u0993 \u0995\u09B0\u09CD\u09AE\u099A\u09BE\u09B0\u09C0",
      academics: "\u098F\u0995\u09BE\u09A1\u09C7\u09AE\u09BF\u0995",
      routines: "\u09B0\u09C1\u099F\u09BF\u09A8",
      notices: "\u09A8\u09CB\u099F\u09BF\u09B6 \u09AC\u09CB\u09B0\u09CD\u09A1",
      results: "\u09AA\u09CD\u09B0\u0995\u09BE\u09B6\u09BF\u09A4 \u09AB\u09B2\u09BE\u09AB\u09B2",
      admission: "\u09AD\u09B0\u09CD\u09A4\u09BF \u09A4\u09A5\u09CD\u09AF",
      calendar: "\u098F\u0995\u09BE\u09A1\u09C7\u09AE\u09BF\u0995 \u0995\u09CD\u09AF\u09BE\u09B2\u09C7\u09A8\u09CD\u09A1\u09BE\u09B0",
      activities: "\u09B8\u09B9-\u09AA\u09BE\u09A0\u0995\u09CD\u09B0\u09AE\u09BF\u0995",
      gallery: "\u0997\u09CD\u09AF\u09BE\u09B2\u09BE\u09B0\u09BF",
      achievements: "\u0985\u09B0\u09CD\u099C\u09A8\u09B8\u09AE\u09C2\u09B9",
      contact: "\u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997",
      privacy: "\u0997\u09CB\u09AA\u09A8\u09C0\u09DF\u09A4\u09BE \u09A8\u09C0\u09A4\u09BF",
      accessibility: "\u09AA\u09CD\u09B0\u09AC\u09C7\u09B6\u0997\u09AE\u09CD\u09AF\u09A4\u09BE"
    };
    DEFAULT_NAVIGATION = [
      { id: "nav_home", labelBn: "\u09AA\u09CD\u09B0\u099A\u09CD\u099B\u09A6", labelEn: "Home", pageKey: "home", visible: true, order: 1 },
      { id: "nav_about", labelBn: "\u09AA\u09B0\u09BF\u099A\u09BF\u09A4\u09BF", labelEn: "About", pageKey: "about", visible: true, order: 2 },
      { id: "nav_committee", labelBn: "\u09AA\u09B0\u09BF\u099A\u09BE\u09B2\u09A8\u09BE \u09AA\u09B0\u09CD\u09B7\u09A6", labelEn: "Committee", pageKey: "committee", visible: true, order: 3 },
      { id: "nav_teachers", labelBn: "\u09B6\u09BF\u0995\u09CD\u09B7\u0995\u09AC\u09C3\u09A8\u09CD\u09A6", labelEn: "Teachers", pageKey: "teachers", visible: true, order: 4 },
      { id: "nav_academics", labelBn: "\u098F\u0995\u09BE\u09A1\u09C7\u09AE\u09BF\u0995", labelEn: "Academics", pageKey: "academics", visible: true, order: 5 },
      { id: "nav_notices", labelBn: "\u09A8\u09CB\u099F\u09BF\u09B6", labelEn: "Notices", pageKey: "notices", visible: true, order: 6 },
      { id: "nav_results", labelBn: "\u09AB\u09B2\u09BE\u09AB\u09B2", labelEn: "Results", pageKey: "results", visible: true, order: 7 },
      { id: "nav_admission", labelBn: "\u09AD\u09B0\u09CD\u09A4\u09BF", labelEn: "Admission", pageKey: "admission", visible: true, order: 8 },
      { id: "nav_activities", labelBn: "\u09B8\u09B9-\u09AA\u09BE\u09A0\u0995\u09CD\u09B0\u09AE\u09BF\u0995", labelEn: "Co-Curricular", pageKey: "activities", visible: true, order: 9 },
      { id: "nav_gallery", labelBn: "\u0997\u09CD\u09AF\u09BE\u09B2\u09BE\u09B0\u09BF", labelEn: "Gallery", pageKey: "gallery", visible: true, order: 10 },
      { id: "nav_contact", labelBn: "\u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997", labelEn: "Contact", pageKey: "contact", visible: true, order: 11 }
    ];
    DEFAULT_HOME_SECTIONS = [
      { key: "notice_ticker", visible: true, order: 1 },
      { key: "hero", visible: true, order: 2 },
      { key: "stats", visible: true, order: 3 },
      { key: "messages", visible: true, order: 4 },
      { key: "notices_preview", visible: true, order: 5 },
      { key: "teachers_preview", visible: true, order: 6 },
      { key: "activities_preview", visible: true, order: 7 },
      { key: "achievements_preview", visible: true, order: 8 },
      { key: "gallery_preview", visible: true, order: 9 },
      { key: "contact_banner", visible: true, order: 10 }
    ];
    FORBIDDEN_PUBLIC_KEYS = /* @__PURE__ */ new Set([
      "nid",
      "fathernid",
      "mothernid",
      "guardiannid",
      "birthreg",
      "birthregistrationno",
      "birthcertificateno",
      "bankaccount",
      "bankaccountnumber",
      "accountnumber",
      "mfsaccount",
      "mfsaccountnumber",
      "mobilebankingnumber",
      "agentaccountnumber",
      "routingnumber",
      "stipend",
      "stipendeligible",
      "hspstipends",
      "hspstipendapplications",
      "basicsalary",
      "salary",
      "payroll",
      "paycode",
      "tinnumber",
      "password",
      "passwordhash",
      "pin",
      "secret",
      "salt",
      "token",
      "accesstoken",
      "refreshtoken",
      "emergencycontactphone",
      "fathername",
      "mothername",
      "spousename",
      "nidattachment",
      "mposheetattachment",
      "documentbirthcertificate",
      "documentfathernid",
      "documentmothernid",
      "students"
    ]);
  }
});

// server.ts
var server_exports = {};
__export(server_exports, {
  app: () => app,
  setupFrontendMiddleware: () => setupFrontendMiddleware,
  startServer: () => startServer,
  stopServer: () => stopServer
});
module.exports = __toCommonJS(server_exports);
var import_config = require("dotenv/config");
var import_express2 = __toESM(require("express"), 1);
var import_path2 = __toESM(require("path"), 1);
var import_fs = __toESM(require("fs"), 1);
var import_multer = __toESM(require("multer"), 1);

// src/security/auditLog.ts
var inMemoryAuditLog = [];
var MAX_IN_MEMORY_LOGS = 500;
function recordAuditEvent(entry) {
  const sanitizedDetails = entry.details ? sanitizeDetails(entry.details) : void 0;
  const fullEntry = {
    id: `audit_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    timestamp: (/* @__PURE__ */ new Date()).toISOString(),
    eventType: entry.eventType,
    userId: entry.userId,
    username: entry.username,
    role: entry.role,
    action: entry.action,
    status: entry.status,
    severity: entry.severity,
    details: sanitizedDetails
  };
  inMemoryAuditLog.unshift(fullEntry);
  if (inMemoryAuditLog.length > MAX_IN_MEMORY_LOGS) {
    inMemoryAuditLog.pop();
  }
  if (typeof process !== "undefined" && process.env && process.env.NODE_ENV === "development") {
    console.info(`[AUDIT ${fullEntry.eventType}] ${fullEntry.action} - ${fullEntry.status}`);
  }
  return fullEntry;
}
function recordSecurityEvent(event) {
  return recordAuditEvent({
    eventType: event.eventType,
    userId: event.userId,
    username: event.username,
    role: event.role,
    action: event.action || event.eventType,
    status: event.status || (event.severity === "LOW" ? "SUCCESS" : "DENIED"),
    severity: event.severity || "MEDIUM",
    details: event.details
  });
}
function sanitizeDetails(details) {
  const result = {};
  const sensitiveRegex = /(pass|password|pin|token|secret|salt|hash|credential|auth)/i;
  const rawPiiRegex = /(^|_)(nid|birthreg|birthregistration|accountnumber|mfsaccount|bankaccount|agentaccount)/i;
  for (const [key, value] of Object.entries(details)) {
    const isExplicitlyMasked = /masked$/i.test(key);
    if (sensitiveRegex.test(key) || !isExplicitlyMasked && rawPiiRegex.test(key)) {
      result[key] = "[REDACTED]";
    } else if (value && typeof value === "object" && !Array.isArray(value)) {
      result[key] = sanitizeDetails(value);
    } else {
      result[key] = value;
    }
  }
  return result;
}

// src/security/permissions.ts
var ROLE_PERMISSIONS = {
  super_admin: [
    // All views
    "view:dashboard",
    "view:students",
    "view:academic",
    "view:examination",
    "view:testimonial",
    "view:finance",
    "view:hr",
    "view:committee",
    "view:scholarships",
    "view:communication",
    "view:activities",
    "view:reports",
    "view:support",
    "view:institution",
    "view:website",
    "view:system_admin",
    // All actions
    "students:create",
    "students:edit",
    "students:delete",
    "students:import",
    "students:export",
    "students:promote",
    "students:transfer",
    "students:discipline",
    "students:alumni",
    "withdrawal:view",
    "withdrawal:create",
    "withdrawal:review",
    "withdrawal:financial_clear",
    "withdrawal:approve",
    "withdrawal:issue",
    "withdrawal:deliver",
    "withdrawal:export_register",
    "withdrawal:revoke_correct",
    "withdrawal:manage_settings",
    "academic:manage",
    "examination:marks_entry",
    "examination:admit_card",
    "examination:seat_plan",
    "examination:tabulation",
    "testimonial:create",
    "testimonial:issue",
    "testimonial:edit",
    "testimonial:delete",
    "testimonial:verify",
    "finance:create",
    "finance:edit",
    "finance:delete",
    "finance:view_reports",
    "hr:manage_staff",
    "hr:attendance",
    "hr:payroll",
    "hr:id_card",
    "committee:manage",
    "scholarships:manage",
    "scholarships:view_sensitive",
    "scholarships:committee_decide",
    "communication:send_sms",
    "communication:notice",
    "cca:manage_master",
    "cca:manage_events",
    "cca:manage_clubs",
    "cca:register_participants",
    "cca:enter_scores",
    "cca:verify_results",
    "cca:approve_publish_results",
    "cca:manage_assembly",
    "cca:verify_assembly",
    "institution:edit_settings",
    "institution:edit_branding",
    "institution:hostel",
    "website:manage",
    "website:publish",
    "website:deploy",
    "backup:export",
    "backup:import",
    "database:reset",
    "users:manage",
    "security:audit_view",
    "media:upload",
    "media:read",
    "media:delete"
  ],
  admin: [
    "view:dashboard",
    "view:students",
    "view:academic",
    "view:examination",
    "view:testimonial",
    "view:finance",
    "view:hr",
    "view:committee",
    "view:scholarships",
    "view:communication",
    "view:activities",
    "view:reports",
    "view:support",
    "view:institution",
    "view:website",
    // Actions for institutional head/admin (no database:reset or system_admin root)
    "students:create",
    "students:edit",
    "students:delete",
    "students:import",
    "students:export",
    "students:promote",
    "students:transfer",
    "students:discipline",
    "students:alumni",
    "withdrawal:view",
    "withdrawal:create",
    "withdrawal:review",
    "withdrawal:financial_clear",
    "withdrawal:approve",
    "withdrawal:issue",
    "withdrawal:deliver",
    "withdrawal:export_register",
    "withdrawal:revoke_correct",
    "withdrawal:manage_settings",
    "academic:manage",
    "examination:marks_entry",
    "examination:admit_card",
    "examination:seat_plan",
    "examination:tabulation",
    "testimonial:create",
    "testimonial:issue",
    "testimonial:edit",
    "testimonial:delete",
    "testimonial:verify",
    "finance:create",
    "finance:edit",
    "finance:delete",
    "finance:view_reports",
    "hr:manage_staff",
    "hr:attendance",
    "hr:payroll",
    "hr:id_card",
    "committee:manage",
    "scholarships:manage",
    "scholarships:view_sensitive",
    "scholarships:committee_decide",
    "communication:send_sms",
    "communication:notice",
    "cca:manage_master",
    "cca:manage_events",
    "cca:manage_clubs",
    "cca:register_participants",
    "cca:enter_scores",
    "cca:verify_results",
    "cca:approve_publish_results",
    "cca:manage_assembly",
    "cca:verify_assembly",
    "institution:edit_settings",
    "institution:hostel",
    "website:manage",
    "website:publish",
    "website:deploy",
    "backup:export",
    "users:manage",
    "security:audit_view",
    "media:upload",
    "media:read",
    "media:delete"
  ],
  teacher: [
    "view:dashboard",
    "view:students",
    "view:academic",
    "view:examination",
    "view:scholarships",
    "view:communication",
    "view:activities",
    "view:reports",
    "view:support",
    // Teacher specific actions (can draft/prepare HSP & TC applications, NOT approve/issue)
    "students:discipline",
    "students:alumni",
    "withdrawal:view",
    "withdrawal:create",
    "withdrawal:review",
    "scholarships:manage",
    "examination:marks_entry",
    "examination:admit_card",
    "examination:seat_plan",
    "communication:notice",
    "cca:manage_events",
    "cca:manage_clubs",
    "cca:register_participants",
    "cca:enter_scores",
    "cca:verify_results",
    "cca:manage_assembly",
    "hr:attendance",
    "media:upload",
    "media:read"
  ],
  accountant: [
    "view:dashboard",
    "view:students",
    "view:finance",
    "view:hr",
    "view:reports",
    "view:support",
    // Accountant actions (can verify financial clearance & export register, NOT approve/issue)
    "withdrawal:view",
    "withdrawal:review",
    "withdrawal:financial_clear",
    "withdrawal:export_register",
    "finance:create",
    "finance:edit",
    "finance:view_reports",
    "hr:payroll",
    "media:read"
  ],
  staff: [
    "view:dashboard",
    "view:students",
    "view:activities",
    "view:support",
    "withdrawal:view",
    "withdrawal:create",
    "withdrawal:deliver",
    "cca:register_participants",
    "cca:manage_assembly",
    "hr:attendance",
    "media:read"
  ],
  student: []
};
var MODULE_VIEW_PERMISSION_MAP = {
  dashboard: "view:dashboard",
  students: "view:students",
  academic: "view:academic",
  examination: "view:examination",
  testimonial: "view:testimonial",
  finance: "view:finance",
  hr: "view:hr",
  committee: "view:committee",
  scholarships: "view:scholarships",
  communication: "view:communication",
  activities: "view:activities",
  reports: "view:reports",
  support: "view:support",
  institution: "view:institution",
  website: "view:website",
  system: "view:system_admin"
};
function hasRolePermission(role, permission, allowedModules) {
  if (!role || typeof role !== "string") {
    return false;
  }
  const rolePerms = ROLE_PERMISSIONS[role];
  if (!rolePerms || !rolePerms.includes(permission)) {
    return false;
  }
  if (role === "super_admin") {
    return true;
  }
  if (Array.isArray(allowedModules)) {
    for (const [modKey, viewPerm] of Object.entries(MODULE_VIEW_PERMISSION_MAP)) {
      if (permission === viewPerm) {
        return allowedModules.includes(modKey);
      }
    }
    const prefix = permission.split(":")[0];
    if (prefix && prefix !== "support") {
      const mappedModule = prefix === "examination" ? "examination" : prefix === "withdrawal" ? "students" : prefix === "backup" || prefix === "database" || prefix === "security" || prefix === "users" ? "system" : prefix;
      if (!allowedModules.includes(mappedModule)) {
        return false;
      }
    }
  }
  return true;
}

// src/security/serverSecurity.ts
function isOriginTrusted(origin) {
  if (!origin) return false;
  const exactMatches = /* @__PURE__ */ new Set([
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "null"
  ]);
  return exactMatches.has(origin);
}
var rateLimitMap = /* @__PURE__ */ new Map();
var RATE_LIMIT_WINDOW_MS = 60 * 1e3;
var MAX_REQUESTS_PER_WINDOW = 600;
function validateOriginAndCsrf(req, res, next) {
  const origin = req.headers["origin"];
  const referer = req.headers["referer"];
  const customHeader = req.headers["x-requested-with"];
  if (["POST", "PUT", "DELETE", "PATCH"].includes(req.method)) {
    if (customHeader !== "BiddalokApp") {
      recordSecurityEvent({
        eventType: "CSRF_BLOCKED",
        severity: "HIGH",
        details: { path: req.path, method: req.method, origin, customHeader }
      });
      res.status(403).json({ success: false, message: "Invalid or missing CSRF verification header." });
      return;
    }
  }
  if (origin && typeof origin === "string") {
    const isAllowed = isOriginTrusted(origin);
    if (!isAllowed) {
      recordSecurityEvent({
        eventType: "ORIGIN_BLOCKED",
        severity: "HIGH",
        details: { path: req.path, method: req.method, origin }
      });
      res.status(403).json({ success: false, message: `Access forbidden from untrusted origin: ${origin}` });
      return;
    }
    res.setHeader("Access-Control-Allow-Origin", origin);
  } else {
    res.setHeader("Access-Control-Allow-Origin", "*");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  if (req.method === "OPTIONS") {
    res.sendStatus(204);
    return;
  }
  next();
}
function applyRateLimit(req, res, next) {
  const forwardedHeader = req.headers["x-forwarded-for"];
  let clientIp = "127.0.0.1";
  if (typeof forwardedHeader === "string") {
    clientIp = forwardedHeader.split(",")[0].trim();
  } else if (Array.isArray(forwardedHeader) && forwardedHeader.length > 0) {
    clientIp = forwardedHeader[0].trim();
  } else if (req.socket.remoteAddress) {
    clientIp = req.socket.remoteAddress;
  }
  const now = Date.now();
  const existing = rateLimitMap.get(clientIp);
  if (!existing || now > existing.resetTime) {
    rateLimitMap.set(clientIp, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    next();
    return;
  }
  existing.count++;
  if (existing.count > MAX_REQUESTS_PER_WINDOW) {
    recordSecurityEvent({
      eventType: "RATE_LIMIT_EXCEEDED",
      severity: "MEDIUM",
      details: { clientIp, count: existing.count, path: req.path }
    });
    res.status(429).json({
      success: false,
      message: "Too many requests. Rate limit exceeded, please try again later."
    });
    return;
  }
  next();
}
function requireApiPermission(permission) {
  return (req, res, next) => {
    const authHeader = req.headers["authorization"];
    const internalSecret = req.headers["x-biddalok-internal-auth"];
    if (internalSecret && internalSecret === process.env.BIDDALOK_INTERNAL_TOKEN) {
      next();
      return;
    }
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      recordSecurityEvent({
        eventType: "API_AUTH_REQUIRED",
        severity: "MEDIUM",
        details: { path: req.path, method: req.method, permission }
      });
      res.status(401).json({
        success: false,
        message: "Authentication required. Missing or invalid Bearer token."
      });
      return;
    }
    const token = authHeader.substring(7).trim();
    if (!token || token.length < 16) {
      recordSecurityEvent({
        eventType: "API_INVALID_TOKEN",
        severity: "HIGH",
        details: { path: req.path, method: req.method, permission }
      });
      res.status(401).json({
        success: false,
        message: "Invalid or malformed session token."
      });
      return;
    }
    const rawRole = req.headers["x-biddalok-role"];
    if (!rawRole) {
      recordSecurityEvent({
        eventType: "API_PERMISSION_DENIED",
        severity: "HIGH",
        details: { path: req.path, method: req.method, permission, reason: "Missing role header" }
      });
      res.status(403).json({
        success: false,
        message: "Forbidden. No role credentials specified in request."
      });
      return;
    }
    const userRole = rawRole;
    if (!hasRolePermission(userRole, permission)) {
      recordSecurityEvent({
        eventType: "API_PERMISSION_DENIED",
        severity: "HIGH",
        role: userRole,
        details: { path: req.path, method: req.method, permission }
      });
      res.status(403).json({
        success: false,
        message: `Forbidden. Role '${userRole}' lacks permission '${permission}'.`
      });
      return;
    }
    res.status(401).json({
      success: false,
      message: "Authentication required. Phase 01: Protected network operations denied by default until Phase 03 sessions are implemented."
    });
    return;
  };
}

// src/security/uploadGuard.ts
var import_path = __toESM(require("path"), 1);
var MAX_UPLOAD_SIZE_BYTES = 10 * 1024 * 1024;
var MIME_TO_EXTENSIONS = {
  "image/jpeg": [".jpg", ".jpeg"],
  "image/png": [".png"],
  "image/webp": [".webp"],
  "application/pdf": [".pdf"]
};
var DANGEROUS_PAYLOAD_PATTERNS = [
  /<script[\s>]/i,
  /<\?php/i,
  /<html[\s>]/i,
  /<!doctype\s+html/i,
  /<svg[\s>]/i,
  /javascript:/i
];
function validateFilename(filename) {
  const baseName = import_path.default.basename(filename || "").trim();
  const sanitized = baseName.replace(/[^a-zA-Z0-9.\-_]/g, "");
  if (!sanitized || sanitized.startsWith(".") || sanitized.includes("..")) {
    return { valid: false, sanitizedFilename: "", error: "Invalid filename" };
  }
  const ext = import_path.default.extname(sanitized).toLowerCase();
  const allowedExts = Object.values(MIME_TO_EXTENSIONS).flat();
  if (!allowedExts.includes(ext)) {
    return { valid: false, sanitizedFilename: "", error: `Disallowed file extension: ${ext || "(none)"}` };
  }
  return { valid: true, sanitizedFilename: sanitized };
}
function validateMimeType(mime, ext) {
  const allowedExts = MIME_TO_EXTENSIONS[mime];
  if (!allowedExts) {
    return false;
  }
  if (ext) {
    return allowedExts.includes(ext.toLowerCase());
  }
  return true;
}
function validateMagicBytes(buffer, ext) {
  if (!buffer || buffer.length < 4) {
    return false;
  }
  const normalizedExt = (ext || "").toLowerCase();
  if (normalizedExt === ".jpg" || normalizedExt === ".jpeg") {
    return buffer[0] === 255 && buffer[1] === 216 && buffer[2] === 255;
  }
  if (normalizedExt === ".png") {
    return buffer.length >= 8 && buffer[0] === 137 && buffer[1] === 80 && buffer[2] === 78 && buffer[3] === 71 && buffer[4] === 13 && buffer[5] === 10 && buffer[6] === 26 && buffer[7] === 10;
  }
  if (normalizedExt === ".pdf") {
    return buffer.length >= 5 && buffer[0] === 37 && buffer[1] === 80 && buffer[2] === 68 && buffer[3] === 70 && buffer[4] === 45;
  }
  if (normalizedExt === ".webp") {
    return buffer.length >= 12 && buffer[0] === 82 && buffer[1] === 73 && buffer[2] === 70 && buffer[3] === 70 && buffer[8] === 87 && buffer[9] === 69 && buffer[10] === 66 && buffer[11] === 80;
  }
  return false;
}
function scanForMaliciousPayloads(buffer) {
  if (!buffer || buffer.length === 0) {
    return { clean: false, reason: "Empty file buffer" };
  }
  const headSize = Math.min(buffer.length, 32768);
  const headText = Buffer.from(buffer.subarray(0, headSize)).toString("latin1");
  const tailText = buffer.length > 32768 ? Buffer.from(buffer.subarray(Math.max(headSize, buffer.length - 32768))).toString("latin1") : "";
  const combined = headText + "\n" + tailText;
  for (const pattern of DANGEROUS_PAYLOAD_PATTERNS) {
    if (pattern.test(combined)) {
      return { clean: false, reason: `Blocked potentially unsafe payload matching ${pattern.source}` };
    }
  }
  return { clean: true };
}
function isPathContained(targetPath, allowedParentDir) {
  if (!targetPath || !allowedParentDir) return false;
  const resolvedParent = import_path.default.resolve(allowedParentDir);
  const resolvedTarget = import_path.default.resolve(targetPath);
  if (resolvedTarget === resolvedParent) return true;
  const rel = import_path.default.relative(resolvedParent, resolvedTarget);
  return Boolean(rel) && !rel.startsWith("..") && !import_path.default.isAbsolute(rel);
}
function sanitizeEntityId(id) {
  return (id || "").replace(/[^a-zA-Z0-9_\-]/g, "");
}

// src/server/routes/api.ts
var import_express = require("express");

// src/server/db.ts
var import_pg = require("pg");
var poolInstance = null;
function createPool() {
  if (process.env.DATABASE_URL) {
    return new import_pg.Pool({
      connectionString: process.env.DATABASE_URL,
      max: 20,
      idleTimeoutMillis: 3e4,
      connectionTimeoutMillis: 2e3
    });
  }
  const password = process.env.PG_PASSWORD || process.env.POSTGRES_PASSWORD;
  if (!password) {
    throw new Error(
      "PostgreSQL configuration error: DATABASE_URL or PG_PASSWORD must be explicitly configured (no default password fallback)."
    );
  }
  return new import_pg.Pool({
    host: process.env.PG_HOST || "127.0.0.1",
    port: parseInt(process.env.PG_PORT || "5432", 10),
    user: process.env.PG_USER || process.env.POSTGRES_USER || "biddalok_admin",
    password,
    database: process.env.PG_DATABASE || process.env.POSTGRES_DB || "biddalok",
    max: 20,
    idleTimeoutMillis: 3e4,
    connectionTimeoutMillis: 2e3
  });
}
function getPool() {
  if (!poolInstance) {
    poolInstance = createPool();
  }
  return poolInstance;
}
async function query(text, params) {
  const pool = getPool();
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    if (process.env.NODE_ENV !== "production") {
      console.log("Executed query", { duration, rows: res.rowCount });
    }
    return res;
  } catch (err) {
    console.error("Database query error:", err.message);
    throw err;
  }
}
async function transaction(callback) {
  const pool = getPool();
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await callback(client);
    await client.query("COMMIT");
    return result;
  } catch (e) {
    await client.query("ROLLBACK");
    throw e;
  } finally {
    client.release();
  }
}

// src/server/routes/api.ts
var import_crypto = __toESM(require("crypto"), 1);

// package.json
var package_default = {
  name: "biddalok",
  private: true,
  version: "1.1.2",
  license: "Apache-2.0",
  description: "Biddalok - School & Institution Management System by SoftDows",
  author: "Ansar Ahammad (Founder, SoftDows) <ahammadansar75@gmail.com>",
  homepage: "https://softdows.com/biddalok",
  main: "electron/main.cjs",
  type: "module",
  scripts: {
    dev: "tsx server.ts",
    build: "vite build && node scripts/generate-icons.cjs && node scripts/post-build-fix.cjs && esbuild server.ts --bundle --platform=node --format=cjs --packages=external --sourcemap --outfile=dist/server.cjs",
    start: "node dist/server.cjs",
    "generate-icons": "node scripts/generate-icons.cjs",
    preview: "vite preview",
    clean: `node -e "fs.rmSync('dist', {recursive:true, force:true}); fs.rmSync('release', {recursive:true, force:true}); fs.rmSync('server.js', {force:true});"`,
    typecheck: "tsc --noEmit",
    lint: "eslint .",
    test: "vitest run",
    "smoke:prod": "node scripts/smoke-test-production.cjs",
    "electron:dev": 'concurrently "vite --port=3000" "wait-on http-get://localhost:3000 && electron ."',
    "build-all": "node scripts/build-all.cjs",
    "build:electron": "npm run build && electron-builder --win",
    "electron:build": "npm run build && electron-builder --win",
    "electron:build:setup": "npm run build && electron-builder --win nsis",
    "electron:build:portable": "npm run build && electron-builder --win portable",
    "electron:build:all": "npm run build && electron-builder --win nsis portable && node scripts/generate-release-artifacts.cjs",
    "electron:build:win": "npm run build && electron-builder --win",
    "electron:build:dir": "npm run build && electron-builder --dir",
    "verify:asar": "node scripts/verify-electron-package.cjs",
    dist: "npm run build && electron-builder --win"
  },
  build: {
    appId: "com.softdows.biddalok",
    productName: "Biddalok by SoftDows",
    copyright: "Copyright \xA9 2026 SoftDows. Developed by Ansar Ahammad",
    icon: "build/icon.ico",
    afterPack: "scripts/verify-electron-package.cjs",
    directories: {
      output: "release"
    },
    files: [
      "dist/**/*",
      "electron/**/*",
      "public/**/*",
      "build/**/*",
      "package.json"
    ],
    win: {
      icon: "build/icon.ico",
      requestedExecutionLevel: "asInvoker",
      legalTrademarks: "Biddalok\u2122 by SoftDows",
      verifyUpdateCodeSignature: true,
      target: [
        {
          target: "nsis",
          arch: [
            "x64"
          ]
        }
      ]
    },
    nsis: {
      oneClick: false,
      allowToChangeInstallationDirectory: true,
      createDesktopShortcut: true,
      createStartMenuShortcut: true,
      shortcutName: "Biddalok by SoftDows",
      uninstallDisplayName: "Biddalok by SoftDows",
      runAfterFinish: true,
      perMachine: false,
      deleteAppDataOnUninstall: false,
      differentialPackage: false,
      warningsAsErrors: false,
      include: "electron/installer.nsh"
    },
    npmRebuild: false
  },
  dependencies: {
    "@fontsource/noto-serif-bengali": "^5.3.0",
    "better-sqlite3": "^13.0.3",
    dexie: "^4.4.5",
    "dexie-react-hooks": "^4.4.0",
    docx: "^9.8.1",
    dotenv: "^17.2.3",
    express: "^4.22.3",
    "html-to-image": "^1.11.13",
    html2canvas: "^1.4.1",
    "idb-keyval": "^6.3.0",
    jspdf: "^4.2.1",
    "jspdf-autotable": "^5.0.8",
    "lucide-react": "^0.546.0",
    motion: "^12.23.24",
    multer: "^2.5.0",
    pg: "^8.23.1",
    "qrcode.react": "^4.2.0",
    react: "^19.0.1",
    "react-dom": "^19.0.1",
    "react-hot-toast": "^2.6.0",
    "react-qr-code": "^2.2.0",
    "react-router-dom": "^7.18.7",
    "tesseract.js": "^7.0.0",
    xlsx: "npm:@e965/xlsx@^0.20.3",
    zustand: "^5.0.15"
  },
  engines: {
    node: ">=22 <25"
  },
  overrides: {
    "@electron/asar": "^4.3.4",
    "@electron/universal": "^3.0.6",
    axios: "^1.23.0",
    glob: "^14.0.9",
    minimatch: "^11.0.12",
    "node-gyp": "^13.2.0",
    plist: "^5.0.1",
    qs: "^6.17.2",
    semver: "^7.8.6",
    tar: "^8.1.7",
    xlsx: "npm:@e965/xlsx@^0.20.3"
  },
  devDependencies: {
    "@eslint/js": "^10.0.1",
    "@resvg/resvg-js": "^2.6.2",
    "@tailwindcss/vite": "^4.1.14",
    "@types/better-sqlite3": "^9.6.0",
    "@types/express": "^4.17.21",
    "@types/multer": "^2.2.0",
    "@types/node": "^22.14.0",
    "@types/pg": "^8.23.1",
    "@types/react": "^19.3.0",
    "@types/react-dom": "^19.3.0",
    "@vitejs/plugin-react": "^5.0.4",
    autoprefixer: "^10.4.21",
    concurrently: "^10.0.5",
    electron: "^43.9.2",
    "electron-builder": "^26.18.0",
    esbuild: "^0.25.0",
    eslint: "^10.17.0",
    "fake-indexeddb": "^6.2.5",
    "png-to-ico": "^3.0.2",
    tailwindcss: "^4.1.14",
    tsx: "^4.21.0",
    typescript: "~5.8.2",
    "typescript-eslint": "^8.75.0",
    vite: "^6.4.6",
    "vite-plugin-pwa": "^2.0.0",
    vitest: "^5.1.2",
    "wait-on": "^9.5.1"
  }
};

// src/version.ts
var APP_VERSION = package_default.version;

// src/server/routes/api.ts
var router = (0, import_express.Router)();
var UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
var MAX_SYNC_BATCH_SIZE = 200;
var MAX_QUERY_LIMIT = 200;
function timingSafeStringEqual(a, b) {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return import_crypto.default.timingSafeEqual(bufA, bufB);
}
function requireEnrollmentAdminAuth(req, res, next) {
  const configuredToken = (process.env.BIDDALOK_ENROLL_ADMIN_TOKEN || "").trim();
  if (!configuredToken || configuredToken.length < 24) {
    res.status(503).json({
      error: "Institution enrollment is disabled until BIDDALOK_ENROLL_ADMIN_TOKEN (>= 24 chars) is configured on the server."
    });
    return;
  }
  const suppliedToken = String(req.headers["x-biddalok-admin-token"] || "").trim();
  if (!suppliedToken || !timingSafeStringEqual(suppliedToken, configuredToken)) {
    res.status(401).json({ error: "Unauthorized: Valid administrator enrollment token required." });
    return;
  }
  next();
}
async function requireInstitutionAuth(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  if (!token || token.length < 32) {
    res.status(401).json({ error: "Missing or invalid authorization token" });
    return;
  }
  try {
    const hash = import_crypto.default.createHash("sha256").update(token).digest("hex");
    const { rows } = await query(
      "SELECT institution_id, is_revoked FROM auth_devices WHERE device_key_hash = $1",
      [hash]
    );
    if (rows.length === 0 || rows[0].is_revoked) {
      res.status(401).json({ error: "Invalid or revoked device token" });
      return;
    }
    req.institutionId = rows[0].institution_id;
    next();
  } catch {
    res.status(500).json({ error: "Auth failed" });
  }
}
router.get("/health", async (_req, res) => {
  try {
    await query("SELECT 1");
    res.json({
      status: "ok",
      version: APP_VERSION,
      api_compatibility: ["v1"],
      migration_readiness: true
    });
  } catch {
    console.error("[HealthCheck] Database connection failed");
    res.status(503).json({ status: "error", error: "Service Unavailable" });
  }
});
router.post("/enroll", requireEnrollmentAdminAuth, async (req, res) => {
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  const eiin = typeof req.body?.eiin === "string" ? req.body.eiin.trim() : null;
  if (!name || name.length > 255) {
    res.status(400).json({ error: "Valid institution name (1-255 chars) required" });
    return;
  }
  if (eiin && (eiin.length > 50 || !/^[a-zA-Z0-9_-]+$/.test(eiin))) {
    res.status(400).json({ error: "Invalid EIIN format" });
    return;
  }
  try {
    await transaction(async (client) => {
      const instId = import_crypto.default.randomUUID();
      await client.query("INSERT INTO institutions (id, name, eiin) VALUES ($1, $2, $3)", [instId, name, eiin]);
      const rawToken = import_crypto.default.randomBytes(32).toString("hex");
      const hash = import_crypto.default.createHash("sha256").update(rawToken).digest("hex");
      const deviceId = import_crypto.default.randomUUID();
      await client.query(
        "INSERT INTO auth_devices (id, institution_id, device_key_hash) VALUES ($1, $2, $3)",
        [deviceId, instId, hash]
      );
      res.status(201).json({ success: true, institutionId: instId, deviceToken: rawToken });
    });
  } catch {
    res.status(500).json({ error: "Enrollment failed" });
  }
});
router.post("/sync/:domain", requireInstitutionAuth, async (req, res) => {
  const institutionId = req.institutionId;
  const domain = req.params.domain;
  const { operations } = req.body || {};
  if (domain !== "students") {
    res.status(400).json({ error: "Unsupported domain for PostgreSQL sync (currently limited to students)." });
    return;
  }
  if (!Array.isArray(operations) || operations.length === 0 || operations.length > MAX_SYNC_BATCH_SIZE) {
    res.status(400).json({ error: `operations must be a non-empty array of at most ${MAX_SYNC_BATCH_SIZE} items.` });
    return;
  }
  for (const op of operations) {
    if (!op || !["upsert", "delete"].includes(op.action) || !op.data || typeof op.data !== "object") {
      res.status(400).json({ error: "Malformed sync operation entry." });
      return;
    }
    if (typeof op.data.id !== "string" || !UUID_REGEX.test(op.data.id)) {
      res.status(400).json({ error: "Each sync operation requires a valid UUID data.id." });
      return;
    }
  }
  try {
    await transaction(async (client) => {
      for (const op of operations) {
        if (op.action === "upsert") {
          const id = op.data.id;
          const classId = typeof op.data.classId === "string" && UUID_REGEX.test(op.data.classId) ? op.data.classId : null;
          await client.query(
            `
              INSERT INTO students (id, institution_id, class_id, student_id, name, name_bn, raw_json)
              VALUES ($1, $2, $3, $4, $5, $6, $7)
              ON CONFLICT (id) DO UPDATE SET
                class_id = EXCLUDED.class_id,
                name = EXCLUDED.name,
                name_bn = EXCLUDED.name_bn,
                raw_json = EXCLUDED.raw_json,
                updated_at = CURRENT_TIMESTAMP
              WHERE students.institution_id = $2
            `,
            [
              id,
              institutionId,
              classId,
              String(op.data.studentId || "").slice(0, 100),
              String(op.data.name || "").slice(0, 255),
              op.data.nameBn ? String(op.data.nameBn).slice(0, 255) : null,
              op.data
            ]
          );
        } else if (op.action === "delete") {
          await client.query("DELETE FROM students WHERE id = $1 AND institution_id = $2", [
            op.data.id,
            institutionId
          ]);
        }
      }
    });
    res.json({ success: true, syncedAt: (/* @__PURE__ */ new Date()).toISOString() });
  } catch (err) {
    console.error("[Sync Error] Domain:", domain, "Msg:", err.message);
    res.status(500).json({ error: "Sync failed: foreign key or validation error" });
  }
});
router.get("/query/:domain", requireInstitutionAuth, async (req, res) => {
  const institutionId = req.institutionId;
  const domain = req.params.domain;
  const parsedLimit = parseInt(String(req.query.limit || "50"), 10);
  const parsedOffset = parseInt(String(req.query.offset || "0"), 10);
  const limit = Number.isFinite(parsedLimit) ? Math.min(Math.max(parsedLimit, 1), MAX_QUERY_LIMIT) : 50;
  const offset = Number.isFinite(parsedOffset) ? Math.max(parsedOffset, 0) : 0;
  if (domain === "students") {
    const { rows } = await query(
      "SELECT raw_json FROM students WHERE institution_id = $1 ORDER BY updated_at DESC LIMIT $2 OFFSET $3",
      [institutionId, limit, offset]
    );
    res.json({ data: rows.map((r) => r.raw_json), limit, offset });
    return;
  }
  res.status(400).json({ error: "Unsupported domain" });
});
router.get("/media/private/:documentId", requireInstitutionAuth, async (req, res) => {
  const docId = req.params.documentId;
  if (!UUID_REGEX.test(docId)) {
    res.status(400).json({ error: "Invalid document identifier" });
    return;
  }
  res.status(501).json({ error: "Private blob streaming is not implemented in the PostgreSQL sync proxy." });
});
router.get("/verify/certificate/:token", async (req, res) => {
  const token = String(req.params.token || "").trim();
  if (!token || token.length > 100 || !/^[a-zA-Z0-9_-]+$/.test(token)) {
    res.status(400).json({ status: "invalid-token" });
    return;
  }
  try {
    const { rows } = await query(
      "SELECT is_revoked, raw_json FROM issued_testimonials WHERE serial_no = $1",
      [token]
    );
    if (rows.length === 0) {
      res.status(404).json({ status: "not-found" });
      return;
    }
    if (rows[0].is_revoked) {
      res.status(403).json({ status: "revoked" });
      return;
    }
    const fullData = rows[0].raw_json || {};
    res.json({
      status: "issued",
      data: {
        studentName: fullData.studentName,
        passingYear: fullData.passingYear,
        examName: fullData.examName,
        issueDate: fullData.issueDate
      }
    });
  } catch {
    res.status(500).json({ error: "Internal server error" });
  }
});
router.get("/public/notices/:institutionId", async (req, res) => {
  const instId = req.params.institutionId;
  if (!UUID_REGEX.test(instId)) {
    res.status(400).json({ error: "Invalid institution identifier" });
    return;
  }
  try {
    const { rows } = await query(
      "SELECT raw_json FROM documents WHERE institution_id = $1 AND is_published = true AND owner_type = 'notice' ORDER BY created_at DESC LIMIT 50",
      [instId]
    );
    res.json({ success: true, data: rows.map((r) => r.raw_json) });
  } catch {
    res.status(500).json({ error: "Failed to fetch public notices" });
  }
});
router.post("/auth/revoke", requireInstitutionAuth, async (req, res) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  const hash = import_crypto.default.createHash("sha256").update(token).digest("hex");
  await query("UPDATE auth_devices SET is_revoked = true WHERE device_key_hash = $1", [hash]);
  res.json({ success: true });
});
var api_default = router;

// server.ts
var isProd = process.env.NODE_ENV === "production";
var projectRoot = process.cwd();
var isLanExplicitlyEnabled = process.env.BIDDALOK_ENABLE_LAN === "true";
var isCloudContainer = Boolean(process.env.K_SERVICE || process.env.AIS_ENV);
var HOST = process.env.BIDDALOK_HOST || process.env.HOST || (isLanExplicitlyEnabled || isCloudContainer ? "0.0.0.0" : "127.0.0.1");
var PORT = parseInt(process.env.BIDDALOK_PORT || process.env.PORT || "3000");
if (isLanExplicitlyEnabled) {
  console.warn("[SECURITY NOTICE] LAN Access is ENABLED. Ensure firewall and strict password policy are configured.");
}
var app = (0, import_express2.default)();
app.set("trust proxy", 1);
var serverInstance = null;
var viteServer = null;
app.use(import_express2.default.json({ limit: "10mb" }));
app.use(import_express2.default.urlencoded({ extended: true, limit: "10mb" }));
app.use("/api", (req, res, next) => {
  if (req.path === "/health") {
    return next();
  }
  return applyRateLimit(req, res, next);
});
app.use("/api", validateOriginAndCsrf);
var isPgSyncEnabled = process.env.BIDDALOK_ENABLE_PG_SYNC === "true";
if (isPgSyncEnabled) {
  app.use("/api/pg", api_default);
} else {
  app.use("/api/pg", (_req, res) => {
    res.status(503).json({
      success: false,
      error: "PostgreSQL sync API is disabled by default. Set BIDDALOK_ENABLE_PG_SYNC=true only for hardened self-hosted deployments."
    });
  });
}
app.use("/Media", validateOriginAndCsrf);
var mediaDir = import_path2.default.join(projectRoot, "Media");
var studentsMediaDir = import_path2.default.join(mediaDir, "Students");
var staffMediaDir = import_path2.default.join(mediaDir, "Staff");
var committeeMediaDir = import_path2.default.join(mediaDir, "Committee");
var instMediaDir = import_path2.default.join(mediaDir, "Institution");
[studentsMediaDir, staffMediaDir, committeeMediaDir, instMediaDir].forEach((dir) => {
  if (!import_fs.default.existsSync(dir)) {
    import_fs.default.mkdirSync(dir, { recursive: true });
  }
});
var upload = (0, import_multer.default)({
  storage: import_multer.default.memoryStorage(),
  limits: {
    fileSize: MAX_UPLOAD_SIZE_BYTES,
    // 10MB
    files: 1
  }
});
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    host: HOST,
    port: PORT,
    lanEnabled: isLanExplicitlyEnabled,
    version: "1.1.0",
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  });
});
var websitePublicDir = import_path2.default.join(mediaDir, "Website");
var websitePublicFile = import_path2.default.join(websitePublicDir, "public-site.json");
app.get("/api/public/website", (_req, res) => {
  try {
    if (!import_fs.default.existsSync(websitePublicFile)) {
      return res.status(404).json({ error: "Public website has not been published yet." });
    }
    const raw = import_fs.default.readFileSync(websitePublicFile, "utf-8");
    const parsed = JSON.parse(raw);
    res.setHeader("Cache-Control", "public, max-age=60");
    return res.json(parsed);
  } catch (err) {
    console.error("Public Website Read Error:", err);
    return res.status(500).json({ error: "Failed to load published website snapshot." });
  }
});
app.put(
  "/api/website/public-snapshot",
  requireApiPermission("website:publish"),
  async (req, res) => {
    try {
      const bundle = req.body;
      if (!bundle || bundle.schemaVersion !== "1.0" || !bundle.institution) {
        return res.status(400).json({ success: false, message: "Invalid public website bundle schema." });
      }
      const { verifyNoPrivateDataLeakage: verifyNoPrivateDataLeakage2 } = await Promise.resolve().then(() => (init_websitePublicProjector(), websitePublicProjector_exports));
      const scan = verifyNoPrivateDataLeakage2(bundle);
      if (!scan.safe) {
        recordSecurityEvent({
          eventType: "PERMISSION_DENIED_MUTATION",
          severity: "CRITICAL",
          action: "WEBSITE_PUBLIC_SNAPSHOT_PRIVACY_VIOLATION",
          details: { violationsCount: scan.violations.length }
        });
        return res.status(422).json({
          success: false,
          message: "Public website publication rejected due to privacy boundary violation.",
          violations: scan.violations
        });
      }
      if (!import_fs.default.existsSync(websitePublicDir)) {
        import_fs.default.mkdirSync(websitePublicDir, { recursive: true });
      }
      import_fs.default.writeFileSync(websitePublicFile, JSON.stringify(bundle, null, 2), "utf-8");
      return res.json({ success: true, contentHash: bundle.contentHash });
    } catch (err) {
      console.error("Public Website Publish Error:", err);
      return res.status(500).json({ success: false, message: "Failed to persist public website snapshot." });
    }
  }
);
var withdrawalMediaDir = import_path2.default.join(mediaDir, "Withdrawal");
var tcVerifyIndexFile = import_path2.default.join(withdrawalMediaDir, "tc-verify-index.json");
var tcPublicIntakeFile = import_path2.default.join(withdrawalMediaDir, "tc-public-intake.json");
var readJsonSafe = (filePath, fallback) => {
  try {
    if (!import_fs.default.existsSync(filePath)) return fallback;
    return JSON.parse(import_fs.default.readFileSync(filePath, "utf-8"));
  } catch {
    return fallback;
  }
};
var writeJsonAtomic = (filePath, data) => {
  if (!import_fs.default.existsSync(withdrawalMediaDir)) {
    import_fs.default.mkdirSync(withdrawalMediaDir, { recursive: true });
  }
  const tmpPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  import_fs.default.writeFileSync(tmpPath, JSON.stringify(data, null, 2), "utf-8");
  import_fs.default.renameSync(tmpPath, filePath);
};
app.get("/api/public/verify/tc/:token", (req, res) => {
  try {
    const rawToken = String(req.params.token || "").trim();
    if (!/^[A-Za-z0-9_-]{6,128}$/.test(rawToken)) {
      return res.status(400).json({ found: false, message: "Invalid verification token format." });
    }
    const indexMap = readJsonSafe(tcVerifyIndexFile, {});
    const record = indexMap[rawToken];
    if (!record) {
      return res.status(404).json({ found: false, message: "Transfer certificate record not found." });
    }
    res.setHeader("Cache-Control", "public, max-age=30");
    return res.json({ found: true, record });
  } catch (err) {
    console.error("Public TC Verify Read Error:", err);
    return res.status(500).json({ found: false, message: "Verification service error." });
  }
});
app.put(
  "/api/withdrawal/public-verify-index",
  requireApiPermission("withdrawal:issue"),
  (req, res) => {
    try {
      const body = req.body || {};
      const token = String(body.verificationToken || "").trim();
      const tcNumber = String(body.tcNumber || "").trim();
      const status = body.status;
      if (!/^[A-Za-z0-9_-]{6,128}$/.test(token) || !tcNumber) {
        return res.status(400).json({ success: false, message: "Invalid verification record payload." });
      }
      if (!["valid", "revoked", "superseded"].includes(status)) {
        return res.status(400).json({ success: false, message: "Invalid verification status." });
      }
      const sanitized = {
        verificationToken: token,
        tcNumber,
        status,
        issueDate: String(body.issueDate || ""),
        institutionNameBn: String(body.institutionNameBn || ""),
        institutionEiin: String(body.institutionEiin || ""),
        studentNameBn: String(body.studentNameBn || ""),
        classNameBn: String(body.classNameBn || ""),
        sessionName: String(body.sessionName || ""),
        ...body.revokedAt ? { revokedAt: String(body.revokedAt) } : {}
      };
      const indexMap = readJsonSafe(tcVerifyIndexFile, {});
      indexMap[token] = sanitized;
      writeJsonAtomic(tcVerifyIndexFile, indexMap);
      return res.json({ success: true, verificationToken: token });
    } catch (err) {
      console.error("TC Verify Index Write Error:", err);
      return res.status(500).json({ success: false, message: "Failed to update verification index." });
    }
  }
);
app.post("/api/public/tc-intake", (req, res) => {
  try {
    const body = req.body || {};
    const studentNameInput = String(body.studentNameInput || "").trim().slice(0, 120);
    const studentIdInput = String(body.studentIdInput || "").trim().slice(0, 40);
    const classInput = String(body.classInput || "").trim().slice(0, 60);
    const rollInput = String(body.rollInput || "").trim().slice(0, 20);
    const applicantName = String(body.applicantName || "").trim().slice(0, 120);
    const applicantRelation = String(body.applicantRelation || "guardian").trim();
    const applicantMobile = String(body.applicantMobile || "").replace(/[^\d+]/g, "").slice(0, 20);
    const reasonId = String(body.reasonId || "").trim().slice(0, 60);
    const reasonNote = String(body.reasonNote || "").trim().slice(0, 400);
    if (!studentNameInput || !classInput || !applicantName || !applicantMobile || !reasonId) {
      return res.status(400).json({
        success: false,
        message: "\u09B6\u09BF\u0995\u09CD\u09B7\u09BE\u09B0\u09CD\u09A5\u09C0\u09B0 \u09A8\u09BE\u09AE, \u09B6\u09CD\u09B0\u09C7\u09A3\u09BF, \u0986\u09AC\u09C7\u09A6\u09A8\u0995\u09BE\u09B0\u09C0\u09B0 \u09A8\u09BE\u09AE, \u09AE\u09CB\u09AC\u09BE\u0987\u09B2 \u09A8\u09AE\u09CD\u09AC\u09B0 \u098F\u09AC\u0982 \u0995\u09BE\u09B0\u09A3 \u0986\u09AC\u09B6\u09CD\u09AF\u0995\u0964"
      });
    }
    if (applicantMobile.length < 10) {
      return res.status(400).json({
        success: false,
        message: "\u09B8\u09A0\u09BF\u0995 \u09AE\u09CB\u09AC\u09BE\u0987\u09B2 \u09A8\u09AE\u09CD\u09AC\u09B0 \u09AA\u09CD\u09B0\u09A6\u09BE\u09A8 \u0995\u09B0\u09C1\u09A8\u0964"
      });
    }
    if (!["father", "mother", "guardian", "self", "authorized_representative"].includes(applicantRelation)) {
      return res.status(400).json({ success: false, message: "Invalid applicant relation." });
    }
    const items = readJsonSafe(tcPublicIntakeFile, []);
    const duplicate = items.find(
      (i) => i.status === "pending_verification" && i.applicantMobile === applicantMobile && String(i.studentNameInput || "").toLowerCase() === studentNameInput.toLowerCase()
    );
    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: "\u098F\u0987 \u09B6\u09BF\u0995\u09CD\u09B7\u09BE\u09B0\u09CD\u09A5\u09C0\u09B0 \u099C\u09A8\u09CD\u09AF \u0987\u09A4\u09BF\u09AE\u09A7\u09CD\u09AF\u09C7 \u098F\u0995\u099F\u09BF \u0986\u09AC\u09C7\u09A6\u09A8 \u09AF\u09BE\u099A\u09BE\u0987\u09DF\u09C7\u09B0 \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE\u09DF \u09B0\u09DF\u09C7\u099B\u09C7\u0964",
        trackingRef: duplicate.trackingRef
      });
    }
    const year = (/* @__PURE__ */ new Date()).getFullYear();
    const seq = items.length + 1;
    const trackingRef = `TC-PUB-${year}-${String(seq).padStart(4, "0")}`;
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const entry = {
      id: `tc_pub_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      trackingRef,
      submittedAt: now,
      studentNameInput,
      ...studentIdInput ? { studentIdInput } : {},
      classInput,
      ...rollInput ? { rollInput } : {},
      applicantName,
      applicantRelation,
      applicantMobile,
      reasonId,
      ...reasonNote ? { reasonNote } : {},
      status: "pending_verification",
      publicStatusMessageBn: "\u0986\u09AA\u09A8\u09BE\u09B0 \u0986\u09AC\u09C7\u09A6\u09A8 \u0997\u09C3\u09B9\u09C0\u09A4 \u09B9\u09DF\u09C7\u099B\u09C7 \u098F\u09AC\u0982 \u09AA\u09CD\u09B0\u09A4\u09BF\u09B7\u09CD\u09A0\u09BE\u09A8 \u0995\u09B0\u09CD\u09A4\u09C3\u0995 \u09AF\u09BE\u099A\u09BE\u0987\u09DF\u09C7\u09B0 \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE\u09DF \u09B0\u09DF\u09C7\u099B\u09C7\u0964",
      updatedAt: now
    };
    items.push(entry);
    writeJsonAtomic(tcPublicIntakeFile, items);
    return res.status(201).json({
      success: true,
      trackingRef: entry.trackingRef,
      submittedAt: entry.submittedAt,
      publicStatusMessageBn: entry.publicStatusMessageBn
    });
  } catch (err) {
    console.error("Public TC Intake Submit Error:", err);
    return res.status(500).json({ success: false, message: "\u0986\u09AC\u09C7\u09A6\u09A8 \u099C\u09AE\u09BE \u09A6\u09C7\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" });
  }
});
app.get("/api/public/tc-intake/status/:trackingRef", (req, res) => {
  try {
    const ref = String(req.params.trackingRef || "").trim();
    const mobile = String(req.query.mobile || "").replace(/[^\d+]/g, "");
    if (!ref || mobile.length < 10) {
      return res.status(400).json({ found: false, message: "\u099F\u09CD\u09B0\u09CD\u09AF\u09BE\u0995\u09BF\u0982 \u09A8\u09AE\u09CD\u09AC\u09B0 \u098F\u09AC\u0982 \u09A8\u09BF\u09AC\u09A8\u09CD\u09A7\u09BF\u09A4 \u09AE\u09CB\u09AC\u09BE\u0987\u09B2 \u09A8\u09AE\u09CD\u09AC\u09B0 \u09A6\u09BF\u09A8\u0964" });
    }
    const items = readJsonSafe(tcPublicIntakeFile, []);
    const match = items.find((i) => i.trackingRef === ref && i.applicantMobile === mobile);
    if (!match) {
      return res.status(404).json({ found: false, message: "\u0995\u09CB\u09A8\u09CB \u09AE\u09BF\u09B2 \u09AA\u09BE\u0993\u09DF\u09BE \u09AF\u09BE\u09DF\u09A8\u09BF\u0964" });
    }
    return res.json({
      found: true,
      trackingRef: match.trackingRef,
      status: match.status,
      linkedApplicationNo: match.linkedApplicationNo || void 0,
      publicStatusMessageBn: match.publicStatusMessageBn,
      submittedAt: match.submittedAt,
      updatedAt: match.updatedAt
    });
  } catch (err) {
    console.error("Public TC Intake Status Error:", err);
    return res.status(500).json({ found: false, message: "\u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u099F\u09BE\u09B8 \u09AF\u09BE\u099A\u09BE\u0987 \u09AC\u09CD\u09AF\u09B0\u09CD\u09A5 \u09B9\u09DF\u09C7\u099B\u09C7\u0964" });
  }
});
app.get(
  "/api/withdrawal/public-intake",
  requireApiPermission("withdrawal:view"),
  (_req, res) => {
    try {
      const items = readJsonSafe(tcPublicIntakeFile, []);
      return res.json({ success: true, items });
    } catch (err) {
      console.error("Withdrawal Public Intake Read Error:", err);
      return res.status(500).json({ success: false, items: [] });
    }
  }
);
app.patch(
  "/api/withdrawal/public-intake/:id",
  requireApiPermission("withdrawal:create"),
  (req, res) => {
    try {
      const id = String(req.params.id || "").trim();
      const { status, linkedApplicationId, linkedApplicationNo, publicStatusMessageBn } = req.body || {};
      if (!["pending_verification", "imported", "rejected"].includes(status)) {
        return res.status(400).json({ success: false, message: "Invalid intake status." });
      }
      const items = readJsonSafe(tcPublicIntakeFile, []);
      const idx = items.findIndex((i) => i.id === id);
      if (idx < 0) {
        return res.status(404).json({ success: false, message: "Intake submission not found." });
      }
      items[idx] = {
        ...items[idx],
        status,
        ...linkedApplicationId ? { linkedApplicationId: String(linkedApplicationId) } : {},
        ...linkedApplicationNo ? { linkedApplicationNo: String(linkedApplicationNo) } : {},
        ...publicStatusMessageBn ? { publicStatusMessageBn: String(publicStatusMessageBn) } : {},
        updatedAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      writeJsonAtomic(tcPublicIntakeFile, items);
      return res.json({ success: true, item: items[idx] });
    } catch (err) {
      console.error("Withdrawal Public Intake Update Error:", err);
      return res.status(500).json({ success: false, message: "Failed to update intake record." });
    }
  }
);
app.post(
  "/api/scan-orphaned-files",
  requireApiPermission("database:reset"),
  (req, res) => {
    try {
      const { validStudentIds } = req.body;
      if (!Array.isArray(validStudentIds)) {
        return res.status(400).json({ success: false, message: "validStudentIds array is required" });
      }
      if (!import_fs.default.existsSync(studentsMediaDir)) {
        return res.json({ success: true, orphanedFolders: [], totalSize: 0 });
      }
      const orphanedFolders = [];
      let totalSize = 0;
      const folders = import_fs.default.readdirSync(studentsMediaDir);
      for (const folder of folders) {
        const folderPath = import_path2.default.join(studentsMediaDir, folder);
        if (!isPathContained(folderPath, studentsMediaDir)) continue;
        const stat = import_fs.default.statSync(folderPath);
        if (stat.isDirectory()) {
          if (!validStudentIds.includes(folder)) {
            let size = 0;
            let count = 0;
            const files = import_fs.default.readdirSync(folderPath);
            for (const file of files) {
              const filePath = import_path2.default.join(folderPath, file);
              if (isPathContained(filePath, folderPath)) {
                const fileStat = import_fs.default.statSync(filePath);
                if (fileStat.isFile()) {
                  size += fileStat.size;
                  count++;
                }
              }
            }
            orphanedFolders.push({ id: folder, size, count });
            totalSize += size;
          }
        }
      }
      recordSecurityEvent({
        eventType: "ORPHAN_SCAN",
        severity: "LOW",
        details: { orphanedCount: orphanedFolders.length, totalSize }
      });
      res.json({ success: true, orphanedFolders, totalSize });
    } catch (error) {
      console.error("Scan Error:", error);
      res.status(500).json({ success: false, message: "Server error during scan" });
    }
  }
);
app.post(
  "/api/delete-orphaned-files",
  requireApiPermission("database:reset"),
  (req, res) => {
    try {
      const { orphanedIds } = req.body;
      if (!Array.isArray(orphanedIds)) {
        return res.status(400).json({ success: false, message: "orphanedIds array is required" });
      }
      let deletedFoldersCount = 0;
      let deletedFilesCount = 0;
      for (const id of orphanedIds) {
        const safeId = sanitizeEntityId(id);
        if (!safeId) continue;
        const folderPath = import_path2.default.join(studentsMediaDir, safeId);
        if (!isPathContained(folderPath, studentsMediaDir)) {
          recordSecurityEvent({
            eventType: "PATH_TRAVERSAL_BLOCKED",
            severity: "HIGH",
            details: { action: "delete-orphaned-files", folderPath }
          });
          continue;
        }
        if (import_fs.default.existsSync(folderPath)) {
          const files = import_fs.default.readdirSync(folderPath);
          for (const file of files) {
            const filePath = import_path2.default.join(folderPath, file);
            if (isPathContained(filePath, folderPath)) {
              import_fs.default.unlinkSync(filePath);
              deletedFilesCount++;
            }
          }
          import_fs.default.rmdirSync(folderPath);
          deletedFoldersCount++;
        }
      }
      recordSecurityEvent({
        eventType: "ORPHAN_DELETE",
        severity: "MEDIUM",
        details: { deletedFoldersCount, deletedFilesCount }
      });
      res.json({
        success: true,
        message: `Deleted ${deletedFoldersCount} folders and ${deletedFilesCount} files.`
      });
    } catch (error) {
      console.error("Delete Error:", error);
      res.status(500).json({ success: false, message: "Server error during deletion" });
    }
  }
);
app.post(
  "/api/upload-document",
  requireApiPermission("media:upload"),
  upload.single("file"),
  (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ success: false, message: "No file uploaded" });
      }
      const type = (req.body.type || "student").toLowerCase();
      const rawDocType = req.body.docType || "Document";
      const rawEntityId = req.body.id || req.body.studentId || req.body.staffId || req.body.memberId || "";
      const filenameValidation = validateFilename(req.file.originalname);
      if (!filenameValidation.valid || !filenameValidation.sanitizedFilename) {
        recordSecurityEvent({
          eventType: "MALICIOUS_UPLOAD_BLOCKED",
          severity: "HIGH",
          details: { error: filenameValidation.error, originalname: req.file.originalname }
        });
        return res.status(400).json({ success: false, message: filenameValidation.error });
      }
      const ext = import_path2.default.extname(filenameValidation.sanitizedFilename).toLowerCase();
      if (!validateMimeType(req.file.mimetype, ext)) {
        recordSecurityEvent({
          eventType: "MALICIOUS_UPLOAD_BLOCKED",
          severity: "HIGH",
          details: { error: "MIME type mismatch or disallowed", mimetype: req.file.mimetype, ext }
        });
        return res.status(400).json({ success: false, message: "MIME type does not match file extension or is not allowed." });
      }
      if (!validateMagicBytes(req.file.buffer, ext)) {
        recordSecurityEvent({
          eventType: "MALICIOUS_UPLOAD_BLOCKED",
          severity: "HIGH",
          details: { error: "Magic bytes mismatch (file spoofing detected)", ext }
        });
        return res.status(400).json({ success: false, message: "File contents do not match the expected file signature." });
      }
      const scanResult = scanForMaliciousPayloads(req.file.buffer);
      if (!scanResult.clean) {
        recordSecurityEvent({
          eventType: "MALWARE_DETECTED",
          severity: "CRITICAL",
          details: { reason: scanResult.reason }
        });
        return res.status(400).json({ success: false, message: "Upload rejected: Security heuristic scan failed." });
      }
      const safeDocType = sanitizeEntityId(rawDocType) || "Doc";
      const safeEntityId = sanitizeEntityId(rawEntityId);
      let targetDir = studentsMediaDir;
      let folderCategory = "Students";
      let safeFilename = "";
      if (type === "institution") {
        targetDir = instMediaDir;
        folderCategory = "Institution";
        safeFilename = `${safeDocType}${ext}`;
      } else {
        if (type === "staff" || type === "teacher") {
          targetDir = staffMediaDir;
          folderCategory = "Staff";
        } else if (type === "committee" || type === "managing_committee") {
          targetDir = committeeMediaDir;
          folderCategory = "Committee";
        } else {
          targetDir = studentsMediaDir;
          folderCategory = "Students";
        }
        if (!safeEntityId) {
          return res.status(400).json({ success: false, message: "Valid entity ID is required for non-institution uploads." });
        }
        targetDir = import_path2.default.join(targetDir, safeEntityId);
        safeFilename = `${safeEntityId}_${safeDocType}${ext}`;
      }
      if (!import_fs.default.existsSync(targetDir)) {
        import_fs.default.mkdirSync(targetDir, { recursive: true });
      }
      const finalFilePath = import_path2.default.join(targetDir, safeFilename);
      if (!isPathContained(finalFilePath, mediaDir)) {
        recordSecurityEvent({
          eventType: "PATH_TRAVERSAL_BLOCKED",
          severity: "CRITICAL",
          details: { finalFilePath, mediaDir }
        });
        return res.status(403).json({ success: false, message: "Path traversal detected." });
      }
      import_fs.default.writeFileSync(finalFilePath, req.file.buffer);
      const relativeUrl = type === "institution" ? `/Media/Institution/${safeFilename}` : `/Media/${folderCategory}/${safeEntityId}/${safeFilename}`;
      recordSecurityEvent({
        eventType: "FILE_UPLOADED",
        severity: "LOW",
        details: { relativeUrl, size: req.file.buffer.length }
      });
      res.json({
        success: true,
        message: "File uploaded successfully",
        filepath: relativeUrl
      });
    } catch (error) {
      console.error("Upload Error:", error);
      res.status(500).json({ success: false, message: "Server error during upload" });
    }
  }
);
app.get("/Media/Institution/:filename", (req, res) => {
  const filename = req.params.filename;
  if (!filename || filename.includes("..") || filename.includes("/") || filename.includes("\\")) {
    return res.status(403).json({ success: false, message: "Invalid media path" });
  }
  const filePath = import_path2.default.join(instMediaDir, filename);
  if (!isPathContained(filePath, instMediaDir) || !import_fs.default.existsSync(filePath)) {
    return res.status(404).json({ success: false, message: "Media file not found" });
  }
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.sendFile(filePath);
});
app.get("/Media/:category/:entityId/:filename", requireApiPermission("media:read"), (req, res) => {
  const { category, entityId, filename } = req.params;
  if (!category || !entityId || !filename || category.includes("..") || entityId.includes("..") || filename.includes("..")) {
    return res.status(403).json({ success: false, message: "Invalid media path" });
  }
  const safeCategory = sanitizeEntityId(category);
  const safeEntityId = sanitizeEntityId(entityId);
  const safeFilename = import_path2.default.basename(filename);
  const filePath = import_path2.default.join(mediaDir, safeCategory, safeEntityId, safeFilename);
  if (!isPathContained(filePath, mediaDir) || !import_fs.default.existsSync(filePath)) {
    return res.status(404).json({ success: false, message: "Media file not found" });
  }
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.sendFile(filePath);
});
async function setupFrontendMiddleware() {
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    viteServer = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(viteServer.middlewares);
  } else {
    const distPath = import_path2.default.join(projectRoot, "dist");
    app.use(import_express2.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path2.default.join(distPath, "index.html"));
    });
  }
}
async function startServer(port = PORT, host = "127.0.0.1") {
  await setupFrontendMiddleware();
  return new Promise((resolve, reject) => {
    serverInstance = app.listen(port, host, () => {
      console.log(`[Biddalok Server] Running on http://${host}:${port}`);
      resolve(serverInstance);
    });
    serverInstance.on("error", (err) => {
      if (err.code === "EADDRINUSE") {
        console.error(`[Biddalok Server] Port ${port} is already in use by another process.`);
      } else {
        console.error("[Biddalok Server] Startup error:", err);
      }
      reject(err);
    });
  });
}
async function stopServer() {
  if (viteServer) {
    await viteServer.close();
    viteServer = null;
  }
  if (serverInstance) {
    await new Promise((resolve) => {
      serverInstance.close(() => resolve());
    });
    serverInstance = null;
  }
}
process.on("SIGTERM", async () => {
  await stopServer();
  process.exit(0);
});
process.on("SIGINT", async () => {
  await stopServer();
  process.exit(0);
});
if (process.env.NODE_ENV !== "test") {
  startServer().catch((err) => {
    console.error("Server failed to start:", err);
  });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  app,
  setupFrontendMiddleware,
  startServer,
  stopServer
});
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
//# sourceMappingURL=server.cjs.map
