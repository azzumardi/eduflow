# Landing Page Redesign Plan — EduFlow

> **Goal:** Mengubah landing page EduFlow agar memiliki style & design yang mirip dengan reference image (Etech LMS Template).
> **Priority:** High — Public-facing first impression.

---

## 1. Design Tokens & Color Palette

| Token              | Value                                           |
|--------------------|--------------------------------------------------|
| Primary            | `#7C3AED` (purple-600)                          |
| Primary Light      | `#A78BFA` (purple-400)                          |
| Primary Dark       | `#5B21B6` (purple-800)                          |
| Gradient Hero      | `linear-gradient(135deg, #C084FC 0%, #7C3AED 100%)` |
| Gradient Bottom    | `linear-gradient(180deg, #EDE9FE 0%, #FDE68A 100%)` |
| Accent / CTA       | `#F59E0B` (amber-500) — untuk badge "Free"       |
| Background         | `#FFFFFF`                                        |
| Card Background    | `#F5F3FF` (purple-50)                           |
| Text Primary       | `#1E1B4B` (indigo-950)                          |
| Text Secondary     | `#6B7280` (gray-500)                            |
| Border             | `#E5E7EB` (gray-200)                            |

---

## 2. Typography

| Element          | Font Family         | Size          | Weight  |
|------------------|---------------------|---------------|---------|
| Logo             | Inter / Geist       | 24px          | 700     |
| Nav Links        | Inter               | 15px          | 500     |
| Hero Heading     | Inter               | 48px (3rem)   | 800     |
| Hero Subtext     | Inter               | 16px          | 400     |
| Section Heading  | Inter               | 32px (2rem)   | 700     |
| Card Title       | Inter               | 18px          | 600     |
| Body Text        | Inter               | 14-16px       | 400     |
| Button Text      | Inter               | 14-16px       | 600     |

---

## 3. Section Breakdown

### 3.1 Navbar

**Layout:** Fixed top, full-width, white bg + subtle bottom border.

```
┌──────────────────────────────────────────────────────────┐
│ Logo    Courses▼  Teachers▼  Offers▼  Contact   [Sign In] [Free Trial] │
└──────────────────────────────────────────────────────────┘
```

- **Logo:** "EduFlow." — bold, purple color, 24px
- **Nav Items:** Hover underline animation, dropdown indicator ▼
- **Sign In:** Ghost button, purple text
- **Free Trial:** Filled button, purple bg, white text, rounded-full
- **Mobile:** Hamburger menu (slide-out drawer)

**File:** `src/components/landing/Navbar.tsx`

---

### 3.2 Hero Section

**Layout:** Two columns on desktop, stacked on mobile. Purple gradient background on left side (partial).

```
┌─────────────────────────────┬──────────────────────┐
│                             │   [Image of student] │
│ Develop your skills in      │   + floating cards:  │
│ a new and unique way        │   • 50+ Online Courses│
│                             │   • 10k+ Students    │
│ [Subtext paragraph...]     │   • Profile avatars  │
│                             │                      │
│ [Enroll Now] [What's X?]   │                      │
│                             │                      │
├─────────────────────────────┴──────────────────────┤
│ Trusted by: duolingo  magic leap  Microsoft  ...   │
└────────────────────────────────────────────────────┘
```

- **Left Column (55%):**
  - Heading: `text-5xl font-extrabold text-indigo-950`
  - Subtext: `text-gray-500 text-base`
  - CTA Buttons:
    - "Enroll Now": Purple filled, rounded-full, white text, `px-8 py-3`
    - "What's EduFlow?": Outlined, purple border, purple text, play icon
  - **Floating Stat Cards** (positioned over image with `absolute`):
    - Purple pill cards with icon + "50+ Online Courses"
    - "10k+ Online Students" with small avatars

- **Right Column (45%):**
  - Large circular clip-path image of a student
  - Overlapping stat cards (purple bg, white text, rounded-xl, shadow-lg)
  - Stacked profile avatar group (4 overlapping circles)

**File:** `src/components/landing/Hero.tsx`

---

### 3.3 Partner Logos Bar

**Layout:** Full-width horizontal strip, gray bg `bg-gray-50`.

```
duolingo  magic leap  Microsoft  Codecov  Think Testing
```

- Grayscale logos, opacity 60%, hover to 100%
- 5 logos, flex row, gap-8, justify-center
- Use `<Image>` with `objectFit: contain`, height ~30px

**File:** `src/components/landing/PartnerLogos.tsx`

---

### 3.4 Search Courses

**Layout:** Centered section with heading + search bar.

```
         Search Courses
  ┌── Search for over 50+ courses ──┐ [Search]
  └──────────────────────────────────┘
```

- **Heading:** `text-3xl font-bold text-center mb-6`
- **Search Bar:**
  - Full-width input with search icon (left)
  - Purple "Search" button (right, inside input or adjacent)
  - `rounded-full`, `bg-white`, `border`, `shadow-sm`, `py-4 px-6`
  - Placeholder: "Search for over 50+ courses"

**File:** `src/components/landing/SearchCourses.tsx`

---

### 3.5 Benefits Section

**Layout:** Two columns — image left, bullet points right. `py-16`.

```
┌──────────────────┬─────────────────────────────┐
│                  │  Benefits From Our Online    │
│  [Illustration/  │  Learning                   │
│   People Image]  │                              │
│                  │  🎓 Online Degrees           │
│                  │     Description text...      │
│                  │  📚 Short Courses            │
│                  │     Description text...      │
│                  │  👨‍🏫 Training From Experts    │
│                  │     Description text...      │
│                  │  🎥 1.5k+ Video Courses      │
│                  │     Description text...      │
└──────────────────┴─────────────────────────────┘
```

- **Image:** Rounded-2xl, `w-full h-auto`
- **Benefits List:** Each item = icon (purple bg circle) + title + description
  - Icon container: `w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center`
  - Icon color: `text-purple-600`
  - Title: `font-semibold text-lg`
  - Description: `text-gray-500 text-sm`

**File:** `src/components/landing/Benefits.tsx`

---

### 3.6 Popular Courses Section

**Layout:** Centered heading + 3-column grid. `bg-purple-50 py-16`.

```
         Our Popular Courses
    Subtext description here...

┌─────────────┬──────────────┬──────────────┐
│ [Course img] │ [Course img] │ [Course img] │
│ 5+ lectures  │ 8+ lectures  │ 4+ lectures  │
│ 85 Students  │ 450 Students │ 160 Students │
│ Web Design   │ Wireframing  │ Python Data  │
│ & Development│ & Prototyping│ Science      │
│ ★★★★★        │ ★★★★☆        │ ★★★★★        │
│ $560.00      │ $180.00      │ $432.00      │
│ [avatar] Name│ [avatar] Name│ [avatar] Name│
└─────────────┴──────────────┴──────────────┘
```

- **Background:** `bg-gradient-to-b from-purple-50 to-white`
- **Heading:** `text-3xl font-bold text-center`
- **Card:** White bg, rounded-xl, shadow-sm, overflow-hidden
  - Image: `h-48 object-cover`
  - Badge: Small purple pill "5+ lectures", "85 Students" → `text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full`
  - Title: `font-semibold text-lg mt-3`
  - Price: `font-bold text-purple-600 text-xl`
  - Instructor: Avatar (32px circle) + name
  - Rating: Star icons

**File:** `src/components/landing/PopularCourses.tsx`

---

### 3.7 Become An Instructor Section

**Layout:** Two columns — text left, image right. `py-16 bg-white`.

```
┌─────────────────────────┬──────────────────┐
│ If You Are A Certified  │                  │
│ Teacher                 │  [Image of       │
│ Then Become An Instructor│   instructor]   │
│                         │                  │
│ ✅ Benefit 1  ✅ Benefit 2│                │
│ ✅ Benefit 3  ✅ Benefit 4│                │
│ ✅ Benefit 5  ✅ Benefit 6│                │
│                         │                  │
│ [Become an Instructor]  │                  │
└─────────────────────────┴──────────────────┘
```

- **Heading:** `text-3xl font-bold` with "Become An Instructor" in purple
- **Benefits Grid:** 2-column grid of check-mark items
  - Icon: Green checkmark circle `✅`
  - Text: `text-sm text-gray-600`
- **CTA Button:** Purple filled, rounded-full
- **Image:** Rounded-2xl, `object-cover`

**File:** `src/components/landing/BecomeInstructor.tsx`

---

### 3.8 Testimonials Section

**Layout:** Centered heading + 3 cards + carousel dots. `bg-purple-50 py-16`.

```
         Student's Testimonials
    What our students have to say...

┌──────────────┬──────────────┬──────────────┐
│ [Avatar]     │ [Avatar]     │ [Avatar]     │
│ Name         │ Name         │ Name         │
│ "Testimonial │ "Testimonial │ "Testimonial │
│  text..."    │  text..."    │  text..."    │
└──────────────┴──────────────┴──────────────┘
        < dot dot dot >
```

- **Card:** White bg, rounded-xl, shadow-sm, p-6
  - Avatar: `w-12 h-12 rounded-full` with ring `ring-purple-200`
  - Name: `font-semibold`
  - Review text: `text-gray-500 text-sm italic`
- **Navigation:** `< >` arrows + dots below
- **Responsive:** Stack to 1 column on mobile

**File:** `src/components/landing/Testimonials.tsx`

---

### 3.9 Newsletter / Get In Touch Section

**Layout:** Full-width purple gradient bg, centered content. `py-16`.

```
┌────────────────────────────────────────────┐
│  Gradient purple background                │
│                                            │
│         Get In Touch!                      │
│  Subscribe to get daily updates (discounts │
│  promo and much more)                      │
│                                            │
│  ┌── Enter your email ──┐ [Subscribe]      │
│  └──────────────────────┘                  │
│                                            │
│  © 2023 EduFlow. All rights reserved.     │
└────────────────────────────────────────────┘
```

- **Background:** `bg-gradient-to-r from-purple-600 to-purple-400`
- **Heading:** `text-white text-3xl font-bold text-center`
- **Subtext:** `text-purple-100 text-center`
- **Input Group:** Rounded-full input + Subscribe button inside
  - Input: `bg-white rounded-full px-6 py-3`
  - Button: `bg-amber-500 text-white rounded-full px-8 py-3 hover:bg-amber-600`
- **Copyright:** `text-purple-200 text-sm text-center mt-8`

**File:** `src/components/landing/Newsletter.tsx`

---

### 3.10 Footer

**Layout:** Dark purple/indigo bg, 4-column grid. `py-12 text-white`.

```
┌─────────────────────────────────────────────────────┐
│ EduFlow.          Company       Support     Links   │
│ Description...    About Us      Help Center  Courses│
│                   Careers       FAQ          Teachers│
│ [Social Icons]    Community     Contact      Pricing│
│                   Terms         Privacy      Blog    │
│                   Services      Report       Privacy │
│                   Us                                  │
│                                                     │
│ Copyright © 2024 EduFlow. All rights reserved.     │
└─────────────────────────────────────────────────────┘
```

- **Background:** `bg-indigo-950`
- **Logo:** "EduFlow." in white, bold, with short description below
- **Columns:** Company, Support, Links — each with list of links
- **Social Icons:** Facebook, Twitter, Instagram, LinkedIn (circle buttons)
- **Copyright:** Centered at bottom, `text-gray-400`

**File:** `src/components/landing/Footer.tsx`

---

## 4. Component Tree (Updated)

```
Landing Page (/)
├── Navbar
│   ├── Logo
│   ├── NavLinks (Courses, Teachers, Offers, Contact)
│   └── AuthButtons (Sign In, Free Trial)
├── Hero
│   ├── HeroContent (heading, subtext, CTAs)
│   ├── HeroImage (student illustration)
│   └── FloatingCards (stats + avatars)
├── PartnerLogos
│   └── Logo[] (Duolingo, Microsoft, etc.)
├── SearchCourses
│   └── SearchBar
├── Benefits
│   ├── BenefitsImage
│   └── BenefitsList (4 items)
├── PopularCourses
│   └── CourseCard[] (3 cards)
├── BecomeInstructor
│   ├── InstructorContent (heading, benefits, CTA)
│   └── InstructorImage
├── Testimonials
│   └── TestimonialCard[] (3 cards)
├── Newsletter
│   └── EmailForm
└── Footer
    ├── Logo & Description
    ├── FooterLinks (3 columns)
    └── SocialIcons
```

---

## 5. Folder Structure (New Files)

```
src/
├── components/
│   └── landing/
│       ├── Navbar.tsx
│       ├── Hero.tsx
│       ├── PartnerLogos.tsx
│       ├── SearchCourses.tsx
│       ├── Benefits.tsx
│       ├── PopularCourses.tsx
│       ├── BecomeInstructor.tsx
│       ├── Testimonials.tsx
│       ├── Newsletter.tsx
│       └── Footer.tsx
├── app/
│   └── page.tsx          (updated — compose all sections)
└── lib/
    └── dummyData.ts      (updated — add testimonial + partner data)
```

---

## 6. Implementation Order

| # | Task                                      | Est. Time |
|---|-------------------------------------------|-----------|
| 1 | Create `landing/` component folder        | 5 min     |
| 2 | Build `Navbar.tsx` + responsive mobile    | 15 min    |
| 3 | Build `Hero.tsx` with floating cards      | 30 min    |
| 4 | Build `PartnerLogos.tsx`                  | 10 min    |
| 5 | Build `SearchCourses.tsx`                 | 10 min    |
| 6 | Build `Benefits.tsx`                      | 20 min    |
| 7 | Build `PopularCourses.tsx` + dummy data   | 20 min    |
| 8 | Build `BecomeInstructor.tsx`              | 15 min    |
| 9 | Build `Testimonials.tsx` + carousel       | 20 min    |
| 10| Build `Newsletter.tsx`                    | 10 min    |
| 11| Build `Footer.tsx`                        | 15 min    |
| 12| Update `page.tsx` to compose all         | 10 min    |
| 13| Responsive testing + adjustments         | 15 min    |
| **Total**                                   | **~3.5 hours** |

---

## 7. Responsive Breakpoints

| Breakpoint   | Behavior                                              |
|--------------|-------------------------------------------------------|
| `< 640px`    | Single column, hamburger nav, stacked cards           |
| `640-768px`  | 2-column grids, collapsed nav                         |
| `768-1024px` | 2-column hero, 2-col course grid                      |
| `> 1024px`   | Full layout: 3-col grids, side-by-side hero           |

---

## 8. Dependencies

| Package             | Purpose                         |
|---------------------|---------------------------------|
| `lucide-react`      | Icons (search, chevron, star, check, play, etc.) |
| `next/image`        | Optimized images                |
| (existing)          | Tailwind CSS, shadcn/ui         |

No new packages needed — Lucide already installed.

---

## 9. Acceptance Criteria

- [ ] Navbar: Fixed top, responsive, auth buttons work
- [ ] Hero: Two-column layout, floating stat cards, CTA buttons
- [ ] Partner Logos: Grayscale strip with 5 logos
- [ ] Search: Functional search bar with icon
- [ ] Benefits: 4 benefit items with icons and descriptions
- [ ] Popular Courses: 3 course cards with pricing, avatars, ratings
- [ ] Become Instructor: Two-column with checkmark benefits grid
- [ ] Testimonials: 3 review cards with avatars
- [ ] Newsletter: Purple gradient, email input + subscribe
- [ ] Footer: 4-column layout, social icons, copyright
- [ ] Mobile responsive at all breakpoints
- [ ] `npm run build` passes without errors
