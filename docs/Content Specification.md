# Portfolio Content Specification
## Ahad Mohammadi — Personal Portfolio

**Document type:** Content Strategy & Specification  
**Primary audience:** Potential Clients & Hiring Teams  
**Portfolio positioning:** Full-stack JavaScript Developer  
**Language:** English  
**Status:** Draft — Content Validation

---

# 1. Content Strategy

## 1.1 Primary Objective

Communicate Ahad Mohammadi's ability to design, develop, and maintain real-world web applications across frontend, backend, and database layers.

The portfolio must serve two equally important audiences:

### Potential Clients

Answer:
- What kind of applications can Ahad build?
- What problems can he solve?
- Can he handle frontend and backend development?
- Does he understand business requirements?
- Can he take ownership of a project?

### Recruiters & Hiring Managers

Answer:
- What is Ahad's professional experience?
- What technologies does he work with?
- Has he worked on real-world applications?
- Can he design database structures and backend logic?
- Can he collaborate with an engineering team?
- Can he work with existing codebases?

## 1.2 Core Positioning

A Full-stack JavaScript Developer focused on building practical, maintainable web applications, from database architecture to user-facing interfaces.

Key positioning attributes:
1. Full-stack development.
2. Product-oriented engineering.
3. Database and backend architecture.
4. Maintainable software.
5. Real-world development experience.
6. Collaboration and problem-solving.

---

# 2. Website Content Architecture

## Home
- Hero
- Selected Work
- What I Do
- Professional Experience
- Technical Expertise
- About
- Contact

## Work
Two categories:

**Featured Case Studies**
- Material Bank Nabshy
- WikiQ Admin Panel

**Selected Client Projects**
- NP Studio
- Notash Group
- Cyan Buildings
- Bon Construction
- Khane Bana

## Individual Case Studies

Dedicated pages:
- Material Bank Nabshy
- WikiQ Admin Panel

## About
- Professional introduction
- Development philosophy
- Experience
- Technical expertise
- Working approach

## Contact
Separate entry points for:
- Project inquiries
- Employment opportunities
- General communication

---

# 3. Material Bank Nabshy — Case Study

## 3.1 Project Identity

**Project:** Material Bank Nabshy  
**Category:** Full-stack Web Application / Marketplace  
**Status:** In Development — Not Yet Launched  
**Contribution:** Individual ownership of database design, API development, and frontend implementation  
**Code availability:** Private  
**Current visual evidence:** No publishable product screenshots available

## 3.2 Project Overview

Material Bank Nabshy is a marketplace concept designed to connect construction material suppliers with builders and other industry participants.

The platform focuses on structured product information, supplier profiles, and a flexible discovery experience.

The project is currently under development and has not launched publicly.

The case study must communicate the engineering work completed so far without presenting the product as a finished or operational marketplace.

## 3.3 My Role

Document the actual responsibilities:
- Database architecture and relational data modeling.
- Backend API development.
- Frontend application development.
- Business logic implementation.
- Application structure and technical documentation.

Clearly distinguish implemented features from planned functionality.

## 3.4 Technical Architecture

Known technologies:

| Layer | Technology |
|---|---|
| Framework | Next.js |
| Language | TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| API | tRPC |
| Frontend | React |
| Data fetching | React Query |

Only include technologies confirmed in the actual implementation.

## 3.5 Engineering Challenges

### A. Relational Data Modeling

The database design includes more than 20 principal entities.

Explain:
- Entity separation.
- Relationship modeling.
- Data integrity.
- Extensibility.
- Important architectural trade-offs.

### B. Type-safe API Architecture

Explain:
- tRPC architecture.
- Shared TypeScript types.
- API procedure organization.
- Frontend/backend integration.

### C. Flexible Product Data

Explain the approach to modeling different product attribute types and the reasoning behind the selected design.

### D. Business Logic

Document:
- User roles.
- Access boundaries.
- Product and supplier workflows.
- Implemented business rules.

Do not present planned functionality as completed.

## 3.6 Visual Evidence Strategy

Since the product has not launched and no UI screenshots are currently available, the case study must use technical evidence instead of fabricated product imagery.

Recommended assets:

1. **System Architecture Diagram**
   - Frontend
   - API layer
   - Backend logic
   - Database

2. **Database ERD**
   - Selected entities
   - Important relationships
   - Data modeling decisions

3. **Data Flow Diagram**
   - A representative user interaction
   - API communication
   - Database operations

4. **Technical Implementation Excerpts**
   - Sanitized schema examples
   - Type definitions
   - API architecture examples

5. **Engineering Decision Visuals**
   - Selected architecture comparisons
   - Trade-off explanations
   - Data modeling examples

All diagrams must represent the actual implementation.

Do not use:
- Fake production screenshots.
- Conceptual UI mockups presented as implemented interfaces.
- Invented performance metrics.
- Screenshots of unfinished features presented as completed functionality.

## 3.7 Case Study Structure

1. Project introduction
2. Product concept
3. My responsibilities
4. System architecture
5. Database design
6. API architecture
7. Engineering challenges
8. Technical diagrams and implementation evidence
9. Current development status
10. Technologies used

## 3.8 Proposed Opening Copy

**Material Bank Nabshy**

*A marketplace built around the needs of the construction industry.*

I am developing a full-stack marketplace that connects construction material suppliers with builders and industry professionals.

My work spans relational database design, backend API development, and frontend implementation, with a focus on building a flexible technical foundation for a growing product.

**Status:** Currently in development.

---

# 4. WikiQ Admin Panel — Case Study

## 4.1 Project Identity

**Project:** WikiQ Admin Panel  
**Category:** Administrative Web Application  
**Project context:** Existing software product  
**Contribution:** Member of the software development team  
**Primary technologies:** React and TypeScript  
**Code availability:** Private  
**Admin interface screenshots:** Not available for publication  
**Public visual evidence:** Screenshots of the public-facing website only

## 4.2 Project Overview

WikiQ is an existing software ecosystem with a website, application, and internal administrative tools.

The platform has approximately 2,000 active and inactive users, with around 100 new users per day.

These figures describe the broader platform, not the administrative panel itself.

## 4.3 My Role

Ahad worked as a member of the WikiQ software development team.

His responsibilities included frontend development and improvements to the administrative interface.

Areas to document:
- React and TypeScript development.
- Administrative interface implementation.
- Complex table development and refactoring.
- Form and data management.
- Improving maintainability of existing components.
- Collaboration within the development team.

Clearly separate personal contributions from team-wide achievements.

## 4.4 Featured Engineering Story

### Refactoring a Complex Table Component

A table component was refactored from approximately 700 lines to approximately 400 lines.

The narrative must explain:

1. Original component responsibilities.
2. Existing implementation problems.
3. Refactoring approach.
4. New component organization.
5. Reusability and maintainability improvements.
6. Technical lessons learned.

Reduced line count alone must not be presented as the primary measure of success.

## 4.5 Other Administrative Features

Potential areas to document:
- Employee management.
- Ticket management.
- Permission management.
- Administrative dashboards.

Before publication, validate which features Ahad personally implemented.

## 4.6 Visual Evidence Strategy

Internal admin screenshots cannot be published.

The case study must therefore separate product context from personal engineering evidence.

### Public Website Screenshots

Use screenshots of the public-facing WikiQ website to:
- Introduce the broader product.
- Explain the product context.
- Establish that WikiQ is an existing software ecosystem.

Do not imply that these screenshots demonstrate the internal admin panel.

### Technical Evidence

Use:
- A conceptual component decomposition diagram.
- A before-and-after structural diagram of the table component.
- A technical explanation of the refactoring.
- Sanitized code examples, only if permission is available.
- Written descriptions of personal contributions.

Diagrams must be clearly identified as architectural or explanatory diagrams, not screenshots of the original admin panel.

Do not recreate the private admin interface as a fake product screenshot.

## 4.7 Case Study Structure

1. Project introduction
2. Existing product context
3. Team and personal responsibilities
4. Administrative application development
5. Complex component development
6. Table refactoring
7. Public product screenshots
8. Technical diagrams and explanations
9. Engineering lessons
10. Technologies used

## 4.8 Proposed Opening Copy

**WikiQ Admin Panel**

*Improving the tools behind a real-world software product.*

As part of the WikiQ software development team, I contributed to the development and improvement of its administrative interface using React and TypeScript.

My work included building administrative features and improving existing frontend components to make the codebase easier to maintain and extend.

---

# 5. Homepage Content Requirements

## Hero

**Ahad Mohammadi**

**Full-stack JavaScript Developer**

I build web applications from the database to the interface, turning complex requirements into practical and maintainable software.

Primary CTA: View Selected Work  
Secondary CTA: Explore My Experience

## Selected Work

Prioritize:
1. Material Bank Nabshy
2. WikiQ Admin Panel

Follow with selected client projects.

Each card must communicate:
- Project name.
- Category.
- Personal contribution.
- Meaningful technical highlight.
- Case study or live project link.

For Material Bank, display an In Development status.

For WikiQ, use the public website only as product context.

## What I Do

**Frontend Engineering**
- React
- Next.js
- TypeScript

**Backend Development**
- Node.js
- API development
- Business logic
- Type-safe application architecture

**Database Engineering**
- PostgreSQL
- Relational data modeling
- Prisma

**Application Delivery**
- Docker
- Linux
- Nginx
- PM2

Only list technologies supported by actual experience.

## About

Communicate:
- Professional background.
- Transition from frontend-focused development to full-stack work.
- Experience with real-world business applications.
- Interest in maintainable architecture.
- Collaboration and ownership.

## Professional Experience

Use a chronological timeline.

For each position include:
- Organization.
- Job title.
- Employment period.
- Responsibilities.
- Selected achievements.

Validate dates and titles before publication.

---

# 6. Content Quality & Evidence Rules

Every published claim must be:
- Based on actual implementation.
- Confirmed by the user.
- Supported by available project evidence where applicable.

Never:
- Present planned functionality as completed.
- Invent performance improvements.
- Attribute team achievements entirely to Ahad.
- Publish confidential project information.
- Present conceptual mockups as actual product interfaces.
- Invent business outcomes or user metrics.

Use accurate terminology:

- Built
- Contributed to
- Designed
- Currently developing
- Planned

Clearly distinguish:
- Public product evidence.
- Private implementation details.
- Technical diagrams.
- Conceptual explanations.

---

# 7. CV Alignment

The English CV is outdated and requires revision.

Align:
- Professional title.
- Employment history.
- Technology stack.
- Project descriptions.
- Personal responsibilities.
- Achievement statements.

The CV should be recruiter-oriented and concise.

The portfolio should contain deeper technical narratives.

---

# 8. Definition of Done

- [ ] Homepage copy finalized.
- [ ] Professional positioning consistent.
- [ ] Material Bank case study validated.
- [ ] Material Bank architecture diagrams prepared.
- [ ] Material Bank implementation status accurately communicated.
- [ ] WikiQ case study validated.
- [ ] Public WikiQ screenshots selected.
- [ ] No confidential admin interface data published.
- [ ] Personal responsibilities accurately described.
- [ ] Experience timeline completed.
- [ ] Technical skills categorized.
- [ ] CV information aligned.
- [ ] All claims verified.

**Document status:** Draft — Awaiting technical validation and content completion.