# NurseFluencers

## Current State
New project. No existing backend or frontend.

## Requested Changes (Diff)

### Add
- Three-page React app: Homepage, Creator Directory, List Your Profile
- Nursemble ecosystem banner at top of every page
- Backend: nurse creator profile storage and retrieval with filtering
- 6 realistic seed nurse creator profiles with realistic sample data
- Footer with Nursemble ecosystem link and 988 Suicide & Crisis Lifeline

### Modify
N/A — new project.

### Remove
N/A — new project.

## Implementation Plan

### Backend
- `NurseCreator` data type: id, name, credentials, specialty, bio, platforms (array of {name, url, followerCount}), photoUrl, openToCollaborations, submittedAt
- `addCreator(profile)` — public, stores a new creator profile, returns the new creator's id
- `getCreators()` — returns all creators
- `getCreatorsByPlatform(platform)` — filter by platform name (TikTok, YouTube, Instagram, Podcast, LinkedIn)
- `getCreatorsBySpecialty(specialty)` — filter by specialty string
- Seed with 6 realistic nurse creator profiles

### Frontend
**Nursemble Banner** (global)
- Appears at top of every page
- Text: "Part of the Nursemble ecosystem — Sign in with Nursemble"
- Teal background

**Page 1: Homepage (`/`)**
- Hero section: headline, subheadline, CTA button "List Your Profile — It's Free" → navigates to `/list`
- Browse by platform row: TikTok, YouTube, Instagram, Podcast, LinkedIn icons (each filters directory)
- Preview grid: first 6 creators from directory with creator cards
- "See All Creators" CTA → navigates to `/directory`

**Page 2: Creator Directory (`/directory`)**
- Search input (filters by name, specialty, credentials)
- Platform filter tabs/chips
- Specialty filter dropdown
- Responsive grid of creator cards
- Creator card: photo, name, credentials badge, specialty, platform icons with follower counts, "Open to Collaborations" badge (conditional)

**Page 3: List Your Profile (`/list`)**
- Form fields: name, credentials, specialty, bio, photo URL, platform entries (platform name + URL + follower count, addable), openToCollaborations toggle
- Submit button — calls `addCreator`, shows success state, redirects to directory

**Footer**
- "NurseFluencers is part of the Nursemble ecosystem"
- 988 Suicide & Crisis Lifeline: "If you or someone you know is in crisis, call or text 988"
