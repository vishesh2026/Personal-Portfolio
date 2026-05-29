"use client";
import { skillsCategories, softSkillsData } from "@/../utils/Data/skills";
import { getSkillIcon, getSkillColor } from "@/../utils/skill-icons";
import SectionReveal from "../SectionReveal";
import {
  Code2,
  Brain,
  MessageCircle,
  Users,
  Clock,
  Sparkles,
  BookOpen,
  UserCheck,
} from "lucide-react";

// ─── Tech Skill Badge ────────────────────────────────────────────────────────

const SkillBadge = ({ skill }: { skill: string }) => {
  const Icon = getSkillIcon(skill);
  const color = getSkillColor(skill);

  return (
    <div className="group flex items-center gap-3 px-5 py-3 rounded-xl border border-white/8 bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/20 transition-all duration-300 cursor-default shadow-sm">
      <Icon
        className="text-xl shrink-0 transition-transform duration-300 group-hover:scale-110"
        style={{ color }}
      />
      <span className="text-sm font-semibold text-slate-200 whitespace-nowrap tracking-wide group-hover:text-white transition-colors duration-300">
        {skill}
      </span>
    </div>
  );
};

// ─── Soft Skill Icon Map ──────────────────────────────────────────────────────

const softIconMap: Record<string, React.ElementType> = {
  brain: Brain,
  message: MessageCircle,
  users: Users,
  clock: Clock,
  sparkles: Sparkles,
  book: BookOpen,
};

// ─── Soft Skill Card ──────────────────────────────────────────────────────────

const SoftSkillCard = ({
  title,
  icon,
  color,
  gradient,
  bg,
  border,
  tags,
}: (typeof softSkillsData)[0]) => {
  const Icon = softIconMap[icon] ?? UserCheck;

  return (
    <div
      className={`group relative flex flex-col gap-5 p-6 rounded-2xl border ${border} ${bg} backdrop-blur-sm hover:scale-[1.02] transition-all duration-300 overflow-hidden`}
    >
      {/* Top glow blob */}
      <div
        className="absolute -top-6 -right-6 w-24 h-24 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"
        style={{ backgroundColor: color }}
      />

      {/* Header */}
      <div className="flex items-center gap-4 relative z-10">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 shadow-lg"
          style={{
            backgroundColor: `${color}20`,
            border: `1px solid ${color}30`,
          }}
        >
          <Icon className="w-6 h-6" style={{ color }} />
        </div>
        <div>
          <h4 className="text-base font-bold text-white tracking-wide">
            {title}
          </h4>
          <div
            className={`mt-1 h-0.5 w-10 rounded-full bg-gradient-to-r ${gradient} group-hover:w-16 transition-all duration-500`}
          />
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 relative z-10">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-[11px] font-semibold px-3 py-1 rounded-full border tracking-wide"
            style={{
              color: color,
              borderColor: `${color}30`,
              backgroundColor: `${color}10`,
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

// ─── Category accent colors ───────────────────────────────────────────────────

const categoryAccents: Record<string, { bar: string; pill: string }> = {
  Languages: { bar: "from-yellow-400 to-orange-500", pill: "#f7df1e" },
  "Frameworks & Libraries": {
    bar: "from-cyan-400 to-blue-500",
    pill: "#61dafb",
  },
  Databases: { bar: "from-green-400 to-emerald-600", pill: "#47a248" },
  "Tools & Platforms": {
    bar: "from-violet-400 to-purple-600",
    pill: "#a78bfa",
  },
};

// ─── Main Component ───────────────────────────────────────────────────────────

function Skills() {
  return (
    <div id="skills" className="relative z-50 py-24 lg:py-40 overflow-hidden">
      {/* Background atmosphere */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[300px] bg-cyan-500/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[300px] bg-violet-500/5 blur-[140px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* ── Section 1: Tech Stack ── */}
        <SectionReveal direction="down">
          <div className="flex flex-col items-center gap-4 mb-16 text-center">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-slate-800 border border-white/10 flex items-center justify-center">
                <Code2 className="w-5 h-5 text-slate-300" />
              </div>
              <span className="text-sm font-bold uppercase tracking-[0.3em] text-slate-400">
                My Tech Universe
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter">
              Skills &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Expertise
              </span>
              <span className="text-cyan-400">.</span>
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl leading-relaxed">
              A collection of technologies I&apos;m proficient with, from
              languages to frameworks and tools
            </p>
          </div>
        </SectionReveal>

        {/* Tech Categories */}
        <div className="flex flex-col gap-14 mb-32">
          {skillsCategories.map((group, groupIndex) => {
            const accent = categoryAccents[group.category] ?? {
              bar: "from-slate-400 to-slate-600",
              pill: "#94a3b8",
            };
            return (
              <SectionReveal
                key={group.category}
                direction="up"
                delay={groupIndex * 0.1}
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-1 h-6 bg-gradient-to-b ${accent.bar} rounded-full`}
                    />
                    <h3 className="text-lg font-bold text-slate-200 tracking-wide">
                      {group.category}
                    </h3>
                    <span className="flex-1 h-[1px] bg-white/5" />
                    <span
                      className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border"
                      style={{
                        color: accent.pill,
                        borderColor: `${accent.pill}30`,
                        backgroundColor: `${accent.pill}10`,
                      }}
                    >
                      {group.skills.length} skills
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {group.skills.map((skill) => (
                      <SkillBadge key={skill} skill={skill} />
                    ))}
                  </div>
                </div>
              </SectionReveal>
            );
          })}
        </div>

        {/* ── Section 2: Professional / Soft Skills ── */}
        <SectionReveal direction="down">
          <div className="flex flex-col items-center gap-4 mb-16 text-center">
            {/* Divider */}
            <div className="flex items-center gap-4 w-full max-w-xl mb-4">
              <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-white/10" />
              <span className="text-white/20 text-xs uppercase tracking-widest font-bold">
                also
              </span>
              <span className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-white/10" />
            </div>

            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-violet-400" />
              </div>
              <span className="text-sm font-bold uppercase tracking-[0.3em] text-slate-400">
                Beyond the Code
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter">
              Professional{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-500">
                Soft Skills
              </span>
            </h2>
            <p className="text-slate-500 text-lg max-w-2xl leading-relaxed">
              Great products are not built with code alone. These are the skills
              that help me think clearly, work effectively, and grow as a
              developer.
            </p>
          </div>
        </SectionReveal>

        {/* Soft Skill Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {softSkillsData.map((skill, index) => (
            <SectionReveal
              key={skill.title}
              direction="up"
              delay={index * 0.08}
            >
              <SoftSkillCard {...skill} />
            </SectionReveal>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Skills;
