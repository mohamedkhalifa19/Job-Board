import { PrismaClient } from "../src/generated/prisma";
import { createClient } from "@supabase/supabase-js";

const prisma = new PrismaClient();

const DEMO_PASSWORD = "Password123!";

const supabaseAdmin =
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
    ? createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
        auth: { autoRefreshToken: false, persistSession: false },
      })
    : null;

/** Creates a matching Supabase Auth user so the seeded Prisma user can log in.
 * No-ops (with a console warning) if Supabase env vars aren't configured. */
async function createAuthUser(email: string, name: string, role: string) {
  if (!supabaseAdmin) return;
  const { error } = await supabaseAdmin.auth.admin.createUser({
    email,
    password: DEMO_PASSWORD,
    email_confirm: true,
    user_metadata: { name, role },
  });
  if (error && !error.message.includes("already been registered")) {
    console.warn(`  ! Could not create auth user for ${email}: ${error.message}`);
  }
}

const COMPANIES = [
  { name: "Northwind Robotics", industry: "Robotics", location: "San Francisco, CA", size: "201-500 employees" },
  { name: "Bluepeak Analytics", industry: "Data & Analytics", location: "Austin, TX", size: "51-200 employees" },
  { name: "Verdant Health", industry: "Healthcare", location: "Boston, MA", size: "500-1000 employees" },
  { name: "Fernwood Studios", industry: "Design", location: "Remote", size: "11-50 employees" },
  { name: "Ironclad Systems", industry: "Cybersecurity", location: "Washington, DC", size: "201-500 employees" },
  { name: "Lumen Financial", industry: "Fintech", location: "New York, NY", size: "500-1000 employees" },
];

const JOB_TEMPLATES: Array<{
  title: string;
  workMode: "REMOTE" | "HYBRID" | "ONSITE";
  employmentType: "FULL_TIME" | "PART_TIME" | "CONTRACT" | "INTERNSHIP" | "TEMPORARY";
  experienceLevel: "ENTRY" | "MID" | "SENIOR" | "LEAD" | "EXECUTIVE";
  salaryMin: number;
  salaryMax: number;
  skills: string[];
}> = [
  { title: "Senior Frontend Engineer", workMode: "REMOTE", employmentType: "FULL_TIME", experienceLevel: "SENIOR", salaryMin: 140000, salaryMax: 190000, skills: ["React", "TypeScript", "Next.js"] },
  { title: "React Developer", workMode: "HYBRID", employmentType: "FULL_TIME", experienceLevel: "MID", salaryMin: 100000, salaryMax: 135000, skills: ["React", "JavaScript", "CSS"] },
  { title: "Product Designer", workMode: "REMOTE", employmentType: "FULL_TIME", experienceLevel: "MID", salaryMin: 95000, salaryMax: 130000, skills: ["Figma", "UX Research", "Design Systems"] },
  { title: "Backend Engineer", workMode: "ONSITE", employmentType: "FULL_TIME", experienceLevel: "SENIOR", salaryMin: 130000, salaryMax: 175000, skills: ["Node.js", "PostgreSQL", "AWS"] },
  { title: "DevOps Engineer", workMode: "REMOTE", employmentType: "FULL_TIME", experienceLevel: "SENIOR", salaryMin: 135000, salaryMax: 180000, skills: ["Kubernetes", "Terraform", "AWS"] },
  { title: "Data Analyst", workMode: "HYBRID", employmentType: "FULL_TIME", experienceLevel: "ENTRY", salaryMin: 70000, salaryMax: 95000, skills: ["SQL", "Python", "Tableau"] },
  { title: "Product Manager", workMode: "HYBRID", employmentType: "FULL_TIME", experienceLevel: "LEAD", salaryMin: 150000, salaryMax: 200000, skills: ["Roadmapping", "Agile", "SQL"] },
  { title: "Machine Learning Engineer", workMode: "REMOTE", employmentType: "FULL_TIME", experienceLevel: "SENIOR", salaryMin: 160000, salaryMax: 210000, skills: ["Python", "PyTorch", "MLOps"] },
  { title: "QA Engineer", workMode: "ONSITE", employmentType: "FULL_TIME", experienceLevel: "MID", salaryMin: 85000, salaryMax: 115000, skills: ["Cypress", "Playwright", "QA Automation"] },
  { title: "Engineering Manager", workMode: "HYBRID", employmentType: "FULL_TIME", experienceLevel: "EXECUTIVE", salaryMin: 180000, salaryMax: 230000, skills: ["Leadership", "Node.js", "React"] },
  { title: "UX Researcher", workMode: "REMOTE", employmentType: "CONTRACT", experienceLevel: "MID", salaryMin: 80000, salaryMax: 110000, skills: ["User Interviews", "Usability Testing"] },
  { title: "Security Engineer", workMode: "ONSITE", employmentType: "FULL_TIME", experienceLevel: "SENIOR", salaryMin: 145000, salaryMax: 195000, skills: ["Penetration Testing", "SIEM", "Python"] },
  { title: "Marketing Manager", workMode: "HYBRID", employmentType: "FULL_TIME", experienceLevel: "MID", salaryMin: 90000, salaryMax: 120000, skills: ["SEO", "Content Strategy", "Analytics"] },
  { title: "Mobile Engineer (iOS)", workMode: "REMOTE", employmentType: "FULL_TIME", experienceLevel: "SENIOR", salaryMin: 135000, salaryMax: 180000, skills: ["Swift", "SwiftUI", "iOS"] },
  { title: "Customer Success Manager", workMode: "HYBRID", employmentType: "FULL_TIME", experienceLevel: "MID", salaryMin: 75000, salaryMax: 100000, skills: ["Account Management", "SaaS"] },
  { title: "Data Engineer", workMode: "REMOTE", employmentType: "FULL_TIME", experienceLevel: "SENIOR", salaryMin: 130000, salaryMax: 175000, skills: ["Airflow", "Spark", "SQL"] },
  { title: "Technical Writer", workMode: "REMOTE", employmentType: "PART_TIME", experienceLevel: "MID", salaryMin: 60000, salaryMax: 85000, skills: ["Documentation", "API Docs"] },
  { title: "Sales Development Rep", workMode: "ONSITE", employmentType: "FULL_TIME", experienceLevel: "ENTRY", salaryMin: 55000, salaryMax: 75000, skills: ["Outbound Sales", "CRM"] },
  { title: "Full Stack Engineer Intern", workMode: "HYBRID", employmentType: "INTERNSHIP", experienceLevel: "ENTRY", salaryMin: 35000, salaryMax: 45000, skills: ["JavaScript", "React", "Node.js"] },
  { title: "Platform Engineer", workMode: "REMOTE", employmentType: "FULL_TIME", experienceLevel: "SENIOR", salaryMin: 145000, salaryMax: 190000, skills: ["Go", "Kubernetes", "gRPC"] },
  { title: "Growth Marketer", workMode: "REMOTE", employmentType: "CONTRACT", experienceLevel: "MID", salaryMin: 70000, salaryMax: 100000, skills: ["Growth Hacking", "A/B Testing"] },
];

const CANDIDATE_NAMES = [
  "Maya Chen", "Jordan Reyes", "Priya Patel", "Ethan Brooks", "Sofia Marin",
  "Lucas Bennett", "Amara Johnson", "Noah Kim", "Isabella Rossi", "Omar Haddad",
  "Grace Liu", "Daniel Osei",
];

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function randomBetween<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]!;
}

function daysAgo(n: number) {
  return new Date(Date.now() - n * 24 * 60 * 60 * 1000);
}

async function main() {
  console.log("Seeding HireFlow...");

  await prisma.notification.deleteMany();
  await prisma.interview.deleteMany();
  await prisma.report.deleteMany();
  await prisma.savedJob.deleteMany();
  await prisma.jobView.deleteMany();
  await prisma.application.deleteMany();
  await prisma.job.deleteMany();
  await prisma.company.deleteMany();
  await prisma.candidateProfile.deleteMany();
  await prisma.user.deleteMany();

  // --- Admin ---
  const admin = await prisma.user.create({
    data: { email: "admin@hireflow.dev", name: "Alex Admin", role: "ADMIN" },
  });
  await createAuthUser(admin.email, admin.name, admin.role);

  // --- Recruiters + companies ---
  const recruiters = [];
  for (const [i, c] of COMPANIES.entries()) {
    const recruiter = await prisma.user.create({
      data: {
        email: `recruiter${i + 1}@hireflow.dev`,
        name: `${c.name.split(" ")[0]} Recruiting Team`,
        role: "RECRUITER",
      },
    });
    await createAuthUser(recruiter.email, recruiter.name, recruiter.role);
    const company = await prisma.company.create({
      data: {
        name: c.name,
        slug: slugify(c.name),
        description: `${c.name} is a fast-growing company in the ${c.industry} space, building products that matter.`,
        industry: c.industry,
        location: c.location,
        website: `https://${slugify(c.name)}.example.com`,
        size: c.size,
        benefits: ["Health, dental & vision insurance", "401(k) match", "Flexible PTO", "Remote-friendly"],
        culture: "We value autonomy, transparency, and continuous learning.",
        status: i === 0 ? "PENDING" : "APPROVED",
        recruiterId: recruiter.id,
      },
    });
    recruiters.push({ recruiter, company });
  }

  // --- Candidates ---
  const candidates = [];
  for (const [i, name] of CANDIDATE_NAMES.entries()) {
    const email = `${slugify(name)}@example.com`;
    const user = await prisma.user.create({
      data: { email, name, role: "CANDIDATE" },
    });
    await createAuthUser(user.email, user.name, user.role);
    const skillPool = JOB_TEMPLATES[i % JOB_TEMPLATES.length]!.skills;
    await prisma.candidateProfile.create({
      data: {
        userId: user.id,
        headline: `${JOB_TEMPLATES[i % JOB_TEMPLATES.length]!.title}`,
        bio: `Experienced professional passionate about building great products.`,
        location: randomBetween(["San Francisco, CA", "Austin, TX", "Remote", "New York, NY", "Boston, MA"]),
        skills: skillPool,
        portfolio: `https://${slugify(name)}.dev`,
        linkedin: `https://linkedin.com/in/${slugify(name)}`,
        resumeUrl: "https://example.com/resume-placeholder.pdf",
        profileViews: Math.floor(Math.random() * 50),
      },
    });
    candidates.push(user);
  }

  // --- Jobs ---
  const jobs = [];
  for (const [i, template] of JOB_TEMPLATES.entries()) {
    const { recruiter, company } = recruiters[i % recruiters.length]!;
    if (company.status !== "APPROVED") continue;

    const job = await prisma.job.create({
      data: {
        title: template.title,
        slug: `${slugify(template.title)}-${i}`,
        description: `We're looking for a ${template.title} to join our growing team. You'll work closely with cross-functional partners to ship high-quality, high-impact work.`,
        responsibilities: [
          "Collaborate with product, design, and engineering to ship features",
          "Own projects end-to-end from planning through delivery",
          "Mentor junior team members and contribute to team best practices",
        ],
        requirements: template.skills.map((s) => `Strong experience with ${s}`),
        qualifications: ["Excellent communication skills", "Bachelor's degree or equivalent practical experience"],
        benefits: ["Competitive salary + equity", "Health, dental & vision insurance", "Flexible PTO"],
        salaryMin: template.salaryMin,
        salaryMax: template.salaryMax,
        currency: "USD",
        location: template.workMode === "REMOTE" ? "Remote" : company.location ?? "San Francisco, CA",
        workMode: template.workMode,
        employmentType: template.employmentType,
        experienceLevel: template.experienceLevel,
        industry: company.industry,
        status: "PUBLISHED",
        deadline: daysAgo(-30),
        companyId: company.id,
        recruiterId: recruiter.id,
        createdAt: daysAgo(Math.floor(Math.random() * 25)),
      },
    });
    jobs.push(job);
  }

  // A couple of draft/paused jobs for realism
  const [firstRecruiter] = recruiters;
  await prisma.job.create({
    data: {
      title: "Staff Software Engineer",
      slug: "staff-software-engineer-draft",
      description: "Draft posting — not yet published.",
      responsibilities: ["Lead architecture decisions"],
      requirements: ["10+ years experience"],
      qualifications: [],
      benefits: [],
      location: "Remote",
      workMode: "REMOTE",
      employmentType: "FULL_TIME",
      experienceLevel: "LEAD",
      status: "DRAFT",
      companyId: firstRecruiter!.company.id,
      recruiterId: firstRecruiter!.recruiter.id,
    },
  });

  // --- Job views ---
  for (const job of jobs) {
    const viewCount = Math.floor(Math.random() * 40) + 5;
    await prisma.jobView.createMany({
      data: Array.from({ length: viewCount }).map(() => ({
        jobId: job.id,
        userId: Math.random() > 0.5 ? randomBetween(candidates).id : null,
      })),
    });
  }

  // --- Applications, interviews, notifications ---
  const statuses = ["APPLIED", "REVIEWING", "SHORTLISTED", "INTERVIEW", "REJECTED", "HIRED"] as const;

  for (const candidate of candidates) {
    const appliedJobs = new Set<string>();
    const numApplications = Math.floor(Math.random() * 4) + 2;

    for (let i = 0; i < numApplications; i++) {
      const job = randomBetween(jobs);
      if (appliedJobs.has(job.id)) continue;
      appliedJobs.add(job.id);

      const status = randomBetween(statuses);
      const application = await prisma.application.create({
        data: {
          candidateId: candidate.id,
          jobId: job.id,
          resumeUrl: "https://example.com/resume-placeholder.pdf",
          coverLetter: `I'm excited to apply for the ${job.title} role — my background aligns closely with what you're looking for.`,
          status,
          appliedAt: daysAgo(Math.floor(Math.random() * 20)),
        },
      });

      await prisma.notification.create({
        data: {
          userId: candidate.id,
          type: "APPLICATION_SUBMITTED",
          title: "Application submitted",
          message: `Your application for ${job.title} was submitted successfully.`,
          link: "/candidate/applications",
          isRead: Math.random() > 0.5,
        },
      });

      if (status === "INTERVIEW" || status === "HIRED") {
        await prisma.interview.create({
          data: {
            applicationId: application.id,
            candidateId: candidate.id,
            jobId: job.id,
            scheduledAt: daysAgo(-Math.floor(Math.random() * 10) - 1),
            type: randomBetween(["PHONE", "VIDEO", "ONSITE", "TECHNICAL"] as const),
            meetingUrl: "https://meet.example.com/interview",
            status: "SCHEDULED",
          },
        });

        await prisma.notification.create({
          data: {
            userId: candidate.id,
            type: "INTERVIEW_SCHEDULED",
            title: "Interview scheduled",
            message: `An interview for ${job.title} has been scheduled.`,
            link: "/candidate/applications",
          },
        });
      }

      await prisma.notification.create({
        data: {
          userId: job.recruiterId,
          type: "NEW_APPLICATION",
          title: "New applicant",
          message: `${candidate.name} applied to ${job.title}.`,
          link: `/recruiter/applicants?job=${job.id}`,
          isRead: Math.random() > 0.3,
        },
      });
    }

    // Saved jobs
    const savedCandidates = jobs.filter(() => Math.random() > 0.7).slice(0, 3);
    for (const job of savedCandidates) {
      await prisma.savedJob.upsert({
        where: { candidateId_jobId: { candidateId: candidate.id, jobId: job.id } },
        create: { candidateId: candidate.id, jobId: job.id },
        update: {},
      });
    }
  }

  console.log(`Seeded: 1 admin, ${recruiters.length} recruiters/companies, ${candidates.length} candidates, ${jobs.length} jobs.`);
  if (supabaseAdmin) {
    console.log(`\nMatching Supabase Auth users were created. Log in with password: ${DEMO_PASSWORD}`);
  } else {
    console.log("\nSUPABASE_SERVICE_ROLE_KEY not set — skipped creating Supabase Auth users.");
    console.log(`Set it in .env and re-run 'npm run db:seed' to enable logging in as these accounts (password: ${DEMO_PASSWORD}).`);
  }
  console.log("Demo accounts:");
  console.log(`  Admin:     ${admin.email}`);
  console.log(`  Recruiter: ${recruiters[0]!.recruiter.email}`);
  console.log(`  Candidate: ${candidates[0]!.email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
