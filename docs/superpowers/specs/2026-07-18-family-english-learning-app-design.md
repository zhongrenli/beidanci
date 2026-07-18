# Family English Learning App Design

Date: 2026-07-18

## Goal

Build a responsive family English learning web app for two children:

- Yangyang, the older brother, is the primary learner. He has just finished grade 4 and will start grade 5. His English foundation is beginner level: he can understand some simple school-taught sentences, but grammar is weak.
- Tongtong, the younger sister, is in kindergarten. She should get a separate picture-first English exposure experience rather than using Yangyang's 1400-word track.

Parents should be able to manage both children, upload avatars, and view learning progress.

## Source Material

Yangyang's main vocabulary track is based on the provided PDF:

`小学英语1400个【核心必备词汇大全】含音标21页.pdf`

The PDF is image-based, 21 pages, and organized into 36 themes. Entries generally contain:

- English word or phrase
- phonetic notation
- part of speech when applicable
- Chinese meaning

Themes include body, school supplies, school, time, color, shape, transportation, festival, occupation, clothes, nature/plants, fruit/vegetable, home/sundry, season/weather, week/month, sport, food/beverage, country/city, music, illness, people, place, animal, number, direction, adjective, preposition, pronoun, adverb, verb, synonym, antonym, basic sentences, abbreviations, and common phrases.

## Product Shape

Use one family app with two child spaces:

- Family parent area: manage children and review progress.
- Yangyang learning area: structured theme-based vocabulary challenge.
- Tongtong learning area: kindergarten picture-based English exposure.

Children do not need separate passwords in the first version. Parents log in, then each child taps their own profile card to enter the right learning route.

The app should be built as a real deployable web application, not only a local static prototype. The target deployment is the family's own cloud server.

## Accounts And Profiles

### Family Account

The first version should support one family account with parent access. Dad and Mom can use the same family login.

The app should be designed so additional parent accounts can be added later, but this is not required in version 1.

### Child Profiles

Create two default child profiles:

- Yangyang: boy, older brother, primary route.
- Tongtong: girl, younger sister, kindergarten route.

Each child profile supports:

- display name
- avatar upload
- route type
- learning progress

Route type determines which learning experience the child sees.

## Yangyang Route

### Learning Model

Yangyang's route is a theme-based level system:

- One level contains about 10 new words.
- Levels are grouped by PDF theme.
- A child can complete one level per day or continue through multiple levels when motivated.
- Incorrect words enter a review pool.

The app should not present learning as "only 10 words per day". It should present "one level = 10 words", with a recommended daily goal of at least one level.

### Level Flow

Each level has five steps:

1. Preview
   Show the 10 words with English, Chinese, phonetic notation, part of speech, and AI pronunciation.

2. Listen And Repeat
   Each word can be played normally and slowly. Recording the child is not required in version 1.

3. Recognition Practice
   Use beginner-friendly exercises:
   - listen and choose the word
   - Chinese meaning to English choice
   - English word to Chinese choice
   - match word and meaning

4. Simple Sentence Practice
   Use short, familiar sentence patterns:
   - `This is a/an ...`
   - `I have ...`
   - `I like ...`
   - `I can ...`
   - `Where is ...?`
   - `It is in/on/under ...`

   The first version should use fill-in-the-blank and multiple choice, not free writing.

5. Level Test
   A short mixed test of about 10 questions. Passing threshold: 80%.

### Difficulty

The route should be gentle because Yangyang is a beginner:

- Start with choices and recognition.
- Introduce spelling gradually.
- Use first-letter hints for spelling.
- Keep phonetics visible but do not test phonetics directly.
- Avoid grammar explanations unless they are very short and directly tied to a sentence.

### Progress

Track for Yangyang:

- current theme
- current level
- levels completed
- words learned
- words mastered
- incorrect words
- review queue
- daily activity
- pass rate per level
- streak days

## Tongtong Route

### Learning Model

Tongtong should not use the 1400-word PDF as her main source. Her route should be a kindergarten-friendly picture-first track.

Each level contains about 6 words.

Early themes:

- colors
- animals
- fruits
- body
- family
- toys
- numbers
- simple actions

### Level Flow

Tongtong's level flow:

1. Picture Cards
   Show large images with English audio. Chinese can be present but secondary.

2. Listen And Tap
   Play a word and ask her to tap the matching picture.

3. Picture To Word
   Show a picture and ask her to choose the matching English word from two or three options.

4. Celebration
   Give simple visual feedback when she completes a set.

No spelling, grammar, or formal test is required in version 1.

### Progress

Track for Tongtong:

- themes explored
- levels completed
- words exposed
- favorite or frequently tapped words if easy to record
- recent activity

## Parent Dashboard

The parent dashboard should be simple and useful:

- child switcher for Yangyang and Tongtong
- today's activity
- overall progress
- recent levels
- wrong words for Yangyang
- review queue for Yangyang
- basic settings for child names and avatars

For version 1, the dashboard should focus on visibility rather than heavy control. Advanced content editing can come later.

## Audio Design

Primary pronunciation should use AI-generated audio.

Requirements:

- American English preferred.
- Clear female voice preferred.
- Slightly slower than normal conversation.
- Stable pronunciation for all words.
- Support normal speed and slow repeat where possible.

Browser speech synthesis is only a fallback. If AI audio is unavailable for a word, use browser speech with an English voice similar to Samantha when available.

Version 1 should be designed to support pre-generated audio files, even if generation happens in batches.

## Data Design

Core data entities:

- FamilyAccount
- ChildProfile
- LearningRoute
- Theme
- Level
- VocabularyItem
- ExerciseAttempt
- LevelResult
- ReviewItem
- AudioAsset

Vocabulary items should support both Yangyang and Tongtong:

- `type`: word, phrase, sentence
- `english`
- `chinese`
- `phonetic`
- `partOfSpeech`
- `themeId`
- `levelId`
- `imageAsset`
- `audioAsset`
- `exampleSentence`
- `route`

Yangyang items mostly come from the PDF. Tongtong items can come from a separate curated kindergarten list.

## Responsive Experience

The app should work well on mobile first:

- large tap targets
- simple navigation
- no dense tables in child mode
- progress visible without clutter
- parent dashboard can be denser on desktop but still usable on phone

Child mode should feel playful but not noisy. Parent mode should feel calm and clear.

## First Version Scope

Version 1 includes:

- responsive web app
- family login
- two child profiles
- avatar upload
- Yangyang theme-based vocabulary levels
- Yangyang exercises and pass/fail level results
- Yangyang wrong-word review pool
- Tongtong picture-first starter route
- parent dashboard
- AI audio architecture with browser fallback

Version 1 can use a small seeded vocabulary subset first, then import the full PDF-derived vocabulary after extraction and cleanup.

## Out Of Scope For Version 1

These are intentionally deferred:

- separate Dad and Mom accounts
- child passwords
- leaderboard
- payment
- public class or teacher management
- voice recording and pronunciation scoring
- full grammar curriculum
- custom parent-authored lessons
- full 1400-word manual correction UI

## Implementation Direction

The first version should be cloud-backed from the start because both parents need to see shared progress for two children.

The implementation should start with Yangyang's main flow, then add the parent dashboard, then add Tongtong's starter route.

## Deployment Target

The user has their own cloud server and has development experience, so the implementation should assume self-hosted deployment.

Recommended deployment shape:

- Web app and API in one project for version 1.
- PostgreSQL for shared family progress and exercise records.
- Server-side storage or mounted object-storage-compatible directory for avatars and generated audio files.
- Docker Compose for deployment on the user's cloud server.
- Environment variables for database URL, session secret, upload directory, and AI audio provider keys.
- Nginx or Caddy can sit in front for HTTPS and domain routing.

This keeps the app portable: it can run locally during development and later be deployed to the user's server without changing the product model.

For version 1, avoid requiring a complex cloud platform. A single VPS with Docker, PostgreSQL, and persistent volumes is enough.
