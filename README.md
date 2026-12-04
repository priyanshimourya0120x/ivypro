# IvyPro Education — Redesigned Website

This package contains the redesigned IvyPro Education website built on the existing Flask structure.

## Design update
- New responsive glass / editorial visual system
- Shared image-collage hero on all routed pages
- 3D-style cards, depth shadows and animated highlight/cursor detail
- Mobile-first navigation with fixed mobile bottom navigation
- WhatsApp-first phone interactions: legacy `tel:` links are converted to WhatsApp enquiry links by JavaScript
- Local education images used instead of external image URLs
- Added a local muted study-journey background video made from the supplied education imagery
- Bootstrap 5.3 used for forms, accordion and responsive utilities

## Main website sections
- Home: study abroad, services, scholarship support, home-visit/meeting CTA, visual campus section and background video
- About: approach, Why IvyPro and Careers links
- Programs: pre-college, admissions, summer programs, memberships, test preparation and career counselling
- Services: admissions, career counselling, test preparation, financial planning, visa guidance, summer programs, pre-college, memberships and scholarships
- Scholarships: enquiry form + scholarship preparation information
- Insights: practical education guidance articles
- Events: student sessions, destination sessions and workshops
- Contact: enquiry form + home visit, online meeting and in-person meeting options

## Test Preparation banner
The Test Preparation hero intentionally uses three education images in a multi-shape collage as requested.

## Video
`static/videos/study-journey-bg.mp4` is a muted background video created locally from the site's education images, so the project does not depend on a third-party video URL.

## Run
Install the dependencies in `requirements.txt`, configure `.env` as needed, then run:

```bash
python app.py
```
