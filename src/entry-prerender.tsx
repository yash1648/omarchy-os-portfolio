import { renderToString } from 'react-dom/server';
import { StaticRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from '@/lib/theme';
import { SiteLayout } from '@/components/layout/SiteLayout';
import { HomePage } from '@/pages/HomePage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { ProjectCaseStudyPage } from '@/pages/ProjectCaseStudyPage';
import { AboutPage } from '@/pages/AboutPage';
import { ExperiencePage } from '@/pages/ExperiencePage';
import { ResumePage } from '@/pages/ResumePage';
import { WritingPage } from '@/pages/WritingPage';
import { ContactPage } from '@/pages/ContactPage';
import NotFound from '@/pages/NotFound';
import { content, flagshipProjects } from '@/data/content';

export interface PrerenderMeta {
  route: string;
  outFile: string;
  title: string;
  description: string;
  type?: 'website' | 'article';
  jsonLd?: Record<string, unknown>;
}

const SITE = content.profile.portfolioUrl.replace(/\/$/, '');

export function getPrerenderRoutes(): PrerenderMeta[] {
  const base: PrerenderMeta[] = [
    {
      route: '/',
      outFile: 'index.html',
      title: `${content.profile.name} — Software Engineer (Backend, Systems & AI Infrastructure)`,
      description: content.profile.intro,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: content.profile.name,
        jobTitle: content.profile.positioning,
        url: SITE,
        email: `mailto:${content.profile.email}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Dhule',
          addressRegion: 'Maharashtra',
          addressCountry: 'IN',
        },
        sameAs: [content.profile.github, content.profile.linkedin, content.profile.x],
      },
    },
    {
      route: '/projects',
      outFile: 'projects/index.html',
      title: `Projects & Case Studies — ${content.profile.name}`,
      description:
        'Flagship systems, AI infrastructure, backend services and open-source developer tools built by Yash Ambarraj Bagal.',
    },
    {
      route: '/about',
      outFile: 'about/index.html',
      title: `About — ${content.profile.name}`,
      description:
        'Background, engineering philosophy and focus areas of Yash Ambarraj Bagal — backend services, systems programming and local-first AI infrastructure.',
    },
    {
      route: '/experience',
      outFile: 'experience/index.html',
      title: `Experience, Education & Certifications — ${content.profile.name}`,
      description:
        'Verified software engineering internships, Computer Engineering education and technical certifications for Yash Ambarraj Bagal.',
    },
    {
      route: '/resume',
      outFile: 'resume/index.html',
      title: `Resume — ${content.profile.name}`,
      description:
        'Accessible web resume overview and downloadable PDF for Yash Ambarraj Bagal — Software Engineer (Backend, Systems & AI Infrastructure).',
    },
    {
      route: '/writing',
      outFile: 'writing/index.html',
      title: `Technical Writing — ${content.profile.name}`,
      description:
        'Guides and engineering notes on Java, Spring Boot, microservices, Rust, local AI systems, Docker and developer tooling by Yash Ambarraj Bagal.',
    },
    {
      route: '/contact',
      outFile: 'contact/index.html',
      title: `Contact — ${content.profile.name}`,
      description:
        'Get in touch with Yash Ambarraj Bagal regarding software engineering roles, open-source collaboration or technical inquiries.',
    },
    {
      route: '/desktop',
      outFile: 'desktop/index.html',
      title: `Omarchy Workstation — ${content.profile.name}`,
      description:
        'Interactive Omarchy-inspired Linux desktop portfolio with draggable windows, keyboard navigation and a simulated terminal.',
    },
    {
      route: '/__not_found__',
      outFile: '404.html',
      title: `Page Not Found — ${content.profile.name}`,
      description: 'The requested page could not be found.',
    },
  ];

  const caseStudies: PrerenderMeta[] = flagshipProjects.map((p) => ({
    route: `/projects/${p.slug}`,
    outFile: `projects/${p.slug}/index.html`,
    title: `${p.title} — Case Study — ${content.profile.name}`,
    description: p.tagline,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareSourceCode',
      name: p.title,
      description: p.description,
      codeRepository: p.github,
      programmingLanguage: p.language,
      author: { '@type': 'Person', name: content.profile.name },
    },
  }));

  return [...base, ...caseStudies];
}

export function renderRoute(url: string): string {
  if (url === '/desktop') {
    return renderToString(
      <ThemeProvider>
        <main className="min-h-screen bg-background text-foreground p-8 text-center">
          <h1 className="text-3xl font-semibold">{content.profile.name}</h1>
          <p className="mt-2 font-mono text-sm text-primary">Omarchy Workstation 2.0 · Interactive Mode</p>
          <p className="mt-4 text-sm text-muted-foreground">
            Interactive desktop mode requires JavaScript. Visit the main portfolio at / for the full static experience.
          </p>
        </main>
      </ThemeProvider>
    );
  }

  return renderToString(
    <ThemeProvider>
      <StaticRouter location={url}>
        <SiteLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/writing" element={<WritingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </SiteLayout>
      </StaticRouter>
    </ThemeProvider>
  );
}
