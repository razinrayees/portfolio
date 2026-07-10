import React, { useState } from 'react';
import { useSite } from '../../lib/SiteContext';
import { SiteData } from '../../lib/firebase';
import { Field, TextArea, Card, Button, SectionHeader } from './AdminUI';
import { ImageUploader } from './ImageUploader';

type Tab = 'hero' | 'about' | 'quote' | 'projects' | 'certificates' | 'contact' | 'service';

export function AdminPanel({ onLogout }: { onLogout: () => Promise<void> }) {
  const { data, update } = useSite();
  const [tab, setTab] = useState<Tab>('hero');
  const [saved, setSaved] = useState(false);

  const save = async (newData: SiteData) => {
    await update(newData);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: 'hero', label: 'Hero' },
    { id: 'about', label: 'About' },
    { id: 'quote', label: 'Quote' },
    { id: 'projects', label: 'Projects' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'contact', label: 'Contact' },
    { id: 'service', label: 'Service Page' },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 text-black">
      <header className="sticky top-0 z-40 bg-white border-b border-neutral-200 px-6 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <a href="/" className="text-neutral-500 hover:text-black text-sm transition-colors">← View Site</a>
          <h1 className="font-['Be_Vietnam'] font-semibold text-xl text-black">Admin Panel</h1>
        </div>
        <div className="flex items-center gap-4">
          {saved && <span className="text-green-600 text-sm font-semibold">Saved!</span>}
          <button
            onClick={() => onLogout()}
            className="text-sm font-semibold text-neutral-500 hover:text-black transition-colors"
          >
            Sign Out
          </button>
        </div>
      </header>

      <div className="flex">
        <aside className="w-56 min-h-[calc(100vh-65px)] bg-white border-r border-neutral-200 p-4 space-y-1 sticky top-[65px]">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`w-full text-left px-4 py-2.5 rounded font-semibold transition-colors ${
                tab === t.id ? 'bg-black text-white' : 'text-neutral-500 hover:bg-neutral-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </aside>

        <main className="flex-1 p-6 max-w-4xl">
          {tab === 'hero' && <HeroEditor data={data} onSave={save} />}
          {tab === 'about' && <AboutEditor data={data} onSave={save} />}
          {tab === 'quote' && <QuoteEditor data={data} onSave={save} />}
          {tab === 'projects' && <ProjectsEditor data={data} onSave={save} />}
          {tab === 'certificates' && <CertificatesEditor data={data} onSave={save} />}
          {tab === 'contact' && <ContactEditor data={data} onSave={save} />}
          {tab === 'service' && <ServiceEditor data={data} onSave={save} />}
        </main>
      </div>
    </div>
  );
}

type EditorProps = { data: SiteData; onSave: (d: SiteData) => Promise<void> };

/* ---------- HERO ---------- */
function HeroEditor({ data, onSave }: EditorProps) {
  const [d, setD] = useState(data);
  const setHero = (k: keyof typeof d.hero, v: unknown) => setD({ ...d, hero: { ...d.hero, [k]: v } });

  const updateLine = (i: number, v: string) => {
    const nameLines = [...d.hero.nameLines];
    nameLines[i] = v;
    setHero('nameLines', nameLines);
  };
  const addLine = () => setHero('nameLines', [...d.hero.nameLines, '']);
  const removeLine = (i: number) => setHero('nameLines', d.hero.nameLines.filter((_, idx) => idx !== i));

  return (
    <div className="space-y-6">
      <SectionHeader title="Hero Section" desc="The main landing area of your portfolio" />
      <Card title="Name Lines">
        {d.hero.nameLines.map((line, i) => (
          <div key={i} className="flex gap-2 items-center">
            <div className="flex-1">
              <Field label={`Line ${i + 1}`} value={line} onChange={(v) => updateLine(i, v)} />
            </div>
            {d.hero.nameLines.length > 1 && (
              <button onClick={() => removeLine(i)} className="mt-5 px-2 text-red-400 text-sm">✕</button>
            )}
          </div>
        ))}
        <button onClick={addLine} className="text-cyan-400 text-sm">+ Add Line</button>
      </Card>
      <Card title="Content">
        <Field label="Logo Text" value={d.hero.logoText ?? ''} onChange={(v) => setHero('logoText', v as string)} />
        <Field label="Tagline" value={d.hero.tagline} onChange={(v) => setHero('tagline', v as string)} />
        <Field label="Button Text" value={d.hero.ctaText} onChange={(v) => setHero('ctaText', v as string)} />
      </Card>
      <Button onClick={() => onSave(d)}>Save Changes</Button>
    </div>
  );
}

/* ---------- ABOUT ---------- */
function AboutEditor({ data, onSave }: EditorProps) {
  const [d, setD] = useState(data);

  const updatePara = (i: number, text: string) => {
    const paragraphs = [...d.about.paragraphs];
    paragraphs[i] = { ...paragraphs[i], text };
    setD({ ...d, about: { ...d.about, paragraphs } });
  };
  const updateHighlight = (i: number, j: number, val: string) => {
    const paragraphs = [...d.about.paragraphs];
    const highlights = [...paragraphs[i].highlights];
    highlights[j] = val;
    paragraphs[i] = { ...paragraphs[i], highlights };
    setD({ ...d, about: { ...d.about, paragraphs } });
  };
  const addPara = () => {
    setD({
      ...d,
      about: { ...d.about, paragraphs: [...d.about.paragraphs, { text: '', highlights: [] }] },
    });
  };
  const removePara = (i: number) => {
    setD({ ...d, about: { ...d.about, paragraphs: d.about.paragraphs.filter((_, idx) => idx !== i) } });
  };
  const addHighlight = (i: number) => {
    const paragraphs = [...d.about.paragraphs];
    paragraphs[i] = { ...paragraphs[i], highlights: [...paragraphs[i].highlights, ''] };
    setD({ ...d, about: { ...d.about, paragraphs } });
  };
  const removeHighlight = (i: number, j: number) => {
    const paragraphs = [...d.about.paragraphs];
    paragraphs[i] = { ...paragraphs[i], highlights: paragraphs[i].highlights.filter((_, idx) => idx !== j) };
    setD({ ...d, about: { ...d.about, paragraphs } });
  };

  return (
    <div className="space-y-6">
      <SectionHeader title="About Section" desc="Use {0}, {1}, etc. as placeholders for highlighted text" />
      <Card title="Section Title">
        <Field label="Title" value={d.about.title} onChange={(v) => setD({ ...d, about: { ...d.about, title: v } })} />
      </Card>
      {d.about.paragraphs.map((p, i) => (
        <Card key={i} title={`Paragraph ${i + 1}`}>
          <TextArea label="Text (use {0}, {1}... for highlights)" value={p.text} onChange={(v) => updatePara(i, v)} rows={3} />
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-semibold text-neutral-300">Highlights</label>
              <button onClick={() => addHighlight(i)} className="text-cyan-400 text-sm">+ Add</button>
            </div>
            {p.highlights.map((h, j) => (
              <div key={j} className="flex gap-2">
                <input
                  value={h}
                  onChange={(e) => updateHighlight(i, j, e.target.value)}
                  className="flex-1 p-2 bg-neutral-800 text-white rounded border border-neutral-700 text-sm"
                  placeholder={`{${j}}`}
                />
                <button onClick={() => removeHighlight(i, j)} className="px-2 text-red-400">✕</button>
              </div>
            ))}
          </div>
          <Button variant="danger" onClick={() => removePara(i)}>Remove Paragraph</Button>
        </Card>
      ))}
      <Button variant="secondary" onClick={addPara}>+ Add Paragraph</Button>
      <div><Button onClick={() => onSave(d)}>Save Changes</Button></div>
    </div>
  );
}

/* ---------- QUOTE ---------- */
function QuoteEditor({ data, onSave }: EditorProps) {
  const [d, setD] = useState(data);
  const setQuote = (k: string, v: any) => setD({ ...d, quote: { ...d.quote, [k]: v } });

  return (
    <div className="space-y-6">
      <SectionHeader title="Quote Section" desc="The highlighted quote banner" />
      <Card title="Content">
        <TextArea label="Text (use {0}, {1} for highlights)" value={d.quote.text} onChange={(v) => setQuote('text', v)} />
        <div className="space-y-2">
          <label className="text-sm font-semibold text-neutral-300">Highlights</label>
          {d.quote.highlights.map((h, j) => (
            <div key={j} className="flex gap-2">
              <input
                value={h}
                onChange={(e) => {
                  const highlights = [...d.quote.highlights];
                  highlights[j] = e.target.value;
                  setQuote('highlights', highlights);
                }}
                className="flex-1 p-2 bg-neutral-800 text-white rounded border border-neutral-700 text-sm"
                placeholder={`{${j}}`}
              />
              <button onClick={() => setQuote('highlights', d.quote.highlights.filter((_, idx) => idx !== j))} className="px-2 text-red-400">✕</button>
            </div>
          ))}
          <button onClick={() => setQuote('highlights', [...d.quote.highlights, ''])} className="text-cyan-400 text-sm">+ Add Highlight</button>
        </div>
        <Field label="Button Text" value={d.quote.ctaText} onChange={(v) => setQuote('ctaText', v)} />
        <Field label="Button Link" value={d.quote.ctaLink} onChange={(v) => setQuote('ctaLink', v)} />
      </Card>
      <Button onClick={() => onSave(d)}>Save Changes</Button>
    </div>
  );
}

/* ---------- PROJECTS ---------- */
function ProjectsEditor({ data, onSave }: EditorProps) {
  const [d, setD] = useState(data);

  const updateItem = (i: number, k: string, v: string) => {
    const items = [...d.projects.items];
    items[i] = { ...items[i], [k]: v };
    setD({ ...d, projects: { ...d.projects, items } });
  };
  const addItem = () => {
    setD({
      ...d,
      projects: { ...d.projects, items: [...d.projects.items, { title: '', description: '', image: '', type: '', link: '' }] },
    });
  };
  const removeItem = (i: number) => {
    setD({ ...d, projects: { ...d.projects, items: d.projects.items.filter((_, idx) => idx !== i) } });
  };

  return (
    <div className="space-y-6">
      <SectionHeader title="Projects Section" desc="Manage your portfolio projects" />
      <Card title="Section Settings">
        <Field label="Section Title" value={d.projects.title} onChange={(v) => setD({ ...d, projects: { ...d.projects, title: v } })} />
        <Field label="GitHub URL" value={d.projects.githubUrl} onChange={(v) => setD({ ...d, projects: { ...d.projects, githubUrl: v } })} />
      </Card>
      {d.projects.items.map((p, i) => (
        <Card key={i} title={`Project ${i + 1}: ${p.title || 'Untitled'}`}>
          <Field label="Title" value={p.title} onChange={(v) => updateItem(i, 'title', v)} />
          <TextArea label="Description" value={p.description} onChange={(v) => updateItem(i, 'description', v)} />
          <Field label="Type" value={p.type} onChange={(v) => updateItem(i, 'type', v)} />
          <Field label="Link" value={p.link} onChange={(v) => updateItem(i, 'link', v)} />
          <ImageUploader
            label="Project Image"
            currentImage={p.image}
            onUploadComplete={(url) => updateItem(i, 'image', url)}
            aspect={4 / 3}
          />
          <Button variant="danger" onClick={() => removeItem(i)}>Remove Project</Button>
        </Card>
      ))}
      <Button variant="secondary" onClick={addItem}>+ Add Project</Button>
      <div><Button onClick={() => onSave(d)}>Save Changes</Button></div>
    </div>
  );
}

/* ---------- CERTIFICATES ---------- */
function CertificatesEditor({ data, onSave }: EditorProps) {
  const [d, setD] = useState(data);

  const updateProvider = (i: number, k: string, v: string) => {
    const providers = [...d.certificates.providers];
    providers[i] = { ...providers[i], [k]: v };
    setD({ ...d, certificates: { ...d.certificates, providers } });
  };
  const addProvider = () => {
    setD({
      ...d,
      certificates: {
        ...d.certificates,
        providers: [...d.certificates.providers, { provider: '', logo: '', subtitle: '', courses: [{ title: '', certificates: [{ title: '', link: '' }] }] }],
      },
    });
  };
  const removeProvider = (i: number) => {
    setD({ ...d, certificates: { ...d.certificates, providers: d.certificates.providers.filter((_, idx) => idx !== i) } });
  };

  const updateCourse = (pi: number, ci: number, v: string) => {
    const providers = [...d.certificates.providers];
    const courses = [...providers[pi].courses];
    courses[ci] = { ...courses[ci], title: v };
    providers[pi] = { ...providers[pi], courses };
    setD({ ...d, certificates: { ...d.certificates, providers } });
  };
  const addCourse = (pi: number) => {
    const providers = [...d.certificates.providers];
    providers[pi] = { ...providers[pi], courses: [...providers[pi].courses, { title: '', certificates: [{ title: '', link: '' }] }] };
    setD({ ...d, certificates: { ...d.certificates, providers } });
  };
  const removeCourse = (pi: number, ci: number) => {
    const providers = [...d.certificates.providers];
    providers[pi] = { ...providers[pi], courses: providers[pi].courses.filter((_, idx) => idx !== ci) };
    setD({ ...d, certificates: { ...d.certificates, providers } });
  };

  const updateCert = (pi: number, ci: number, xi: number, k: 'title' | 'link', v: string) => {
    const providers = [...d.certificates.providers];
    const courses = [...providers[pi].courses];
    const certificates = [...courses[ci].certificates];
    certificates[xi] = { ...certificates[xi], [k]: v };
    courses[ci] = { ...courses[ci], certificates };
    providers[pi] = { ...providers[pi], courses };
    setD({ ...d, certificates: { ...d.certificates, providers } });
  };
  const addCert = (pi: number, ci: number) => {
    const providers = [...d.certificates.providers];
    const courses = [...providers[pi].courses];
    courses[ci] = { ...courses[ci], certificates: [...courses[ci].certificates, { title: '', link: '' }] };
    providers[pi] = { ...providers[pi], courses };
    setD({ ...d, certificates: { ...d.certificates, providers } });
  };
  const removeCert = (pi: number, ci: number, xi: number) => {
    const providers = [...d.certificates.providers];
    const courses = [...providers[pi].courses];
    courses[ci] = { ...courses[ci], certificates: courses[ci].certificates.filter((_, idx) => idx !== xi) };
    providers[pi] = { ...providers[pi], courses };
    setD({ ...d, certificates: { ...d.certificates, providers } });
  };

  return (
    <div className="space-y-6">
      <SectionHeader title="Certificates Section" desc="Manage certificate providers and courses" />
      <Card title="Section Title">
        <Field label="Title" value={d.certificates.title} onChange={(v) => setD({ ...d, certificates: { ...d.certificates, title: v } })} />
      </Card>
      {d.certificates.providers.map((prov, pi) => (
        <Card key={pi} title={`Provider: ${prov.provider || 'Untitled'}`}>
          <Field label="Provider Name" value={prov.provider} onChange={(v) => updateProvider(pi, 'provider', v)} />
          <Field label="Subtitle" value={prov.subtitle} onChange={(v) => updateProvider(pi, 'subtitle', v)} />
          <ImageUploader
            label="Provider Logo"
            currentImage={prov.logo}
            onUploadComplete={(url) => updateProvider(pi, 'logo', url)}
            aspect={1}
          />
          {prov.courses.map((course, ci) => (
            <div key={ci} className="border border-neutral-700 rounded p-4 space-y-3 bg-neutral-800/50">
              <Field label="Course Title" value={course.title} onChange={(v) => updateCourse(pi, ci, v)} />
              {course.certificates.map((cert, xi) => (
                <div key={xi} className="flex gap-2">
                  <input
                    value={cert.title}
                    onChange={(e) => updateCert(pi, ci, xi, 'title', e.target.value)}
                    className="flex-1 p-2 bg-neutral-800 text-white rounded border border-neutral-700 text-sm"
                    placeholder="Certificate title"
                  />
                  <input
                    value={cert.link}
                    onChange={(e) => updateCert(pi, ci, xi, 'link', e.target.value)}
                    className="flex-1 p-2 bg-neutral-800 text-white rounded border border-neutral-700 text-sm"
                    placeholder="Certificate link"
                  />
                  <button onClick={() => removeCert(pi, ci, xi)} className="px-2 text-red-400">✕</button>
                </div>
              ))}
              <div className="flex gap-2">
                <button onClick={() => addCert(pi, ci)} className="text-cyan-400 text-sm">+ Add Certificate</button>
                <button onClick={() => removeCourse(pi, ci)} className="text-red-400 text-sm">Remove Course</button>
              </div>
            </div>
          ))}
          <button onClick={() => addCourse(pi)} className="text-cyan-400 text-sm">+ Add Course</button>
          <Button variant="danger" onClick={() => removeProvider(pi)}>Remove Provider</Button>
        </Card>
      ))}
      <Button variant="secondary" onClick={addProvider}>+ Add Provider</Button>
      <div><Button onClick={() => onSave(d)}>Save Changes</Button></div>
    </div>
  );
}

/* ---------- CONTACT ---------- */
function ContactEditor({ data, onSave }: EditorProps) {
  const [d, setD] = useState(data);
  const setC = (k: string, v: any) => setD({ ...d, contact: { ...d.contact, [k]: v } });

  return (
    <div className="space-y-6">
      <SectionHeader title="Contact Section" desc="Contact details and form settings" />
      <Card title="Content">
        <Field label="Title" value={d.contact.title} onChange={(v) => setC('title', v)} />
        <TextArea label="Heading (use {0}, {1} for highlights)" value={d.contact.heading} onChange={(v) => setC('heading', v)} />
        <div className="space-y-2">
          <label className="text-sm font-semibold text-neutral-300">Highlights</label>
          {d.contact.highlights.map((h, j) => (
            <div key={j} className="flex gap-2">
              <input
                value={h}
                onChange={(e) => {
                  const highlights = [...d.contact.highlights];
                  highlights[j] = e.target.value;
                  setC('highlights', highlights);
                }}
                className="flex-1 p-2 bg-neutral-800 text-white rounded border border-neutral-700 text-sm"
              />
              <button onClick={() => setC('highlights', d.contact.highlights.filter((_, idx) => idx !== j))} className="px-2 text-red-400">✕</button>
            </div>
          ))}
          <button onClick={() => setC('highlights', [...d.contact.highlights, ''])} className="text-cyan-400 text-sm">+ Add Highlight</button>
        </div>
      </Card>
      <Card title="Contact Details">
        <Field label="Email" value={d.contact.email} onChange={(v) => setC('email', v)} />
        <Field label="LinkedIn URL" value={d.contact.linkedin} onChange={(v) => setC('linkedin', v)} />
        <Field label="GitHub URL" value={d.contact.github} onChange={(v) => setC('github', v)} />
        <Field label="Formspree Endpoint" value={d.contact.formspreeEndpoint} onChange={(v) => setC('formspreeEndpoint', v)} />
      </Card>
      <Button onClick={() => onSave(d)}>Save Changes</Button>
    </div>
  );
}

/* ---------- SERVICE PAGE ---------- */
function ServiceEditor({ data, onSave }: EditorProps) {
  const [d, setD] = useState(data);
  const s = d.service;
  const setS = (path: string, v: any) => {
    const newData = { ...d };
    let cur: any = newData.service;
    const keys = path.split('.');
    for (let i = 0; i < keys.length - 1; i++) {
      cur[keys[i]] = { ...cur[keys[i]] };
      cur = cur[keys[i]];
    }
    cur[keys[keys.length - 1]] = v;
    setD(newData);
  };

  return (
    <div className="space-y-6">
      <SectionHeader title="Service Page (/mail)" desc="Content for the professional email service page" />

      <Card title="Hero">
        <Field label="Title (use \n for line break)" value={s.hero.title} onChange={(v) => setS('hero.title', v)} />
        <TextArea label="Subtitle (use {0} for accent text)" value={s.hero.subtitle} onChange={(v) => setS('hero.subtitle', v)} />
        <Field label="Accent Text" value={s.hero.accentText} onChange={(v) => setS('hero.accentText', v)} />
        <Field label="Button Text" value={s.hero.ctaText} onChange={(v) => setS('hero.ctaText', v)} />
      </Card>

      <Card title="About">
        <Field label="Title" value={s.about.title} onChange={(v) => setS('about.title', v)} />
        {s.about.paragraphs.map((p, i) => (
          <div key={i} className="space-y-2 border border-neutral-700 rounded p-3 bg-neutral-800/50">
            <TextArea label={`Paragraph ${i + 1} (use {0}, {1}...)`} value={p.text} onChange={(v) => {
              const paragraphs = [...s.about.paragraphs];
              paragraphs[i] = { ...paragraphs[i], text: v };
              setS('about.paragraphs', paragraphs);
            }} />
            <div className="space-y-1">
              {p.highlights.map((h, j) => (
                <input
                  key={j}
                  value={h}
                  onChange={(e) => {
                    const paragraphs = [...s.about.paragraphs];
                    const highlights = [...paragraphs[i].highlights];
                    highlights[j] = e.target.value;
                    paragraphs[i] = { ...paragraphs[i], highlights };
                    setS('about.paragraphs', paragraphs);
                  }}
                  className="w-full p-2 bg-neutral-800 text-white rounded border border-neutral-700 text-sm"
                  placeholder={`{${j}}`}
                />
              ))}
            </div>
          </div>
        ))}
      </Card>

      <Card title="Features">
        <Field label="Title" value={s.features.title} onChange={(v) => setS('features.title', v)} />
        {s.features.items.map((f, i) => (
          <div key={i} className="border border-neutral-700 rounded p-3 bg-neutral-800/50 space-y-2">
            <Field label={`Feature ${i + 1} Title`} value={f.title} onChange={(v) => {
              const items = [...s.features.items];
              items[i] = { ...items[i], title: v };
              setS('features.items', items);
            }} />
            <TextArea label="Description" value={f.description} onChange={(v) => {
              const items = [...s.features.items];
              items[i] = { ...items[i], description: v };
              setS('features.items', items);
            }} />
            <button onClick={() => setS('features.items', s.features.items.filter((_, idx) => idx !== i))} className="text-red-400 text-sm">Remove</button>
          </div>
        ))}
        <button onClick={() => setS('features.items', [...s.features.items, { title: '', description: '' }])} className="text-cyan-400 text-sm">+ Add Feature</button>
      </Card>

      <Card title="Process">
        <Field label="Title" value={s.process.title} onChange={(v) => setS('process.title', v)} />
        {s.process.steps.map((step, i) => (
          <div key={i} className="border border-neutral-700 rounded p-3 bg-neutral-800/50 space-y-2">
            <Field label="Step Number" value={step.step} onChange={(v) => {
              const steps = [...s.process.steps];
              steps[i] = { ...steps[i], step: v };
              setS('process.steps', steps);
            }} />
            <Field label="Title" value={step.title} onChange={(v) => {
              const steps = [...s.process.steps];
              steps[i] = { ...steps[i], title: v };
              setS('process.steps', steps);
            }} />
            <TextArea label="Description" value={step.description} onChange={(v) => {
              const steps = [...s.process.steps];
              steps[i] = { ...steps[i], description: v };
              setS('process.steps', steps);
            }} />
            <button onClick={() => setS('process.steps', s.process.steps.filter((_, idx) => idx !== i))} className="text-red-400 text-sm">Remove</button>
          </div>
        ))}
        <button onClick={() => setS('process.steps', [...s.process.steps, { step: '', title: '', description: '' }])} className="text-cyan-400 text-sm">+ Add Step</button>
      </Card>

      <Card title="Why Section">
        <Field label="Title" value={s.why.title} onChange={(v) => setS('why.title', v)} />
        {s.why.benefits.map((b, i) => (
          <div key={i} className="border border-neutral-700 rounded p-3 bg-neutral-800/50 space-y-2">
            <Field label={`Benefit ${i + 1} Title`} value={b.title} onChange={(v) => {
              const benefits = [...s.why.benefits];
              benefits[i] = { ...benefits[i], title: v };
              setS('why.benefits', benefits);
            }} />
            <TextArea label="Description" value={b.description} onChange={(v) => {
              const benefits = [...s.why.benefits];
              benefits[i] = { ...benefits[i], description: v };
              setS('why.benefits', benefits);
            }} />
            <button onClick={() => setS('why.benefits', s.why.benefits.filter((_, idx) => idx !== i))} className="text-red-400 text-sm">Remove</button>
          </div>
        ))}
        <button onClick={() => setS('why.benefits', [...s.why.benefits, { title: '', description: '' }])} className="text-cyan-400 text-sm">+ Add Benefit</button>
      </Card>

      <Card title="Contact Section">
        <Field label="Title" value={s.contact.title} onChange={(v) => setS('contact.title', v)} />
        <TextArea label="Heading (use {0}, {1} for highlights)" value={s.contact.heading} onChange={(v) => setS('contact.heading', v)} />
        <div className="space-y-2">
          <label className="text-sm font-semibold text-neutral-300">Highlights</label>
          {s.contact.highlights.map((h, j) => (
            <div key={j} className="flex gap-2">
              <input
                value={h}
                onChange={(e) => {
                  const highlights = [...s.contact.highlights];
                  highlights[j] = e.target.value;
                  setS('contact.highlights', highlights);
                }}
                className="flex-1 p-2 bg-neutral-800 text-white rounded border border-neutral-700 text-sm"
              />
              <button onClick={() => setS('contact.highlights', s.contact.highlights.filter((_, idx) => idx !== j))} className="px-2 text-red-400">✕</button>
            </div>
          ))}
          <button onClick={() => setS('contact.highlights', [...s.contact.highlights, ''])} className="text-cyan-400 text-sm">+ Add Highlight</button>
        </div>
      </Card>

      <Button onClick={() => onSave(d)}>Save Changes</Button>
    </div>
  );
}
