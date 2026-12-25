---
label: 01 / after hours
heading: things i’ve *built.*
projects:
  - slug: rename-dirs
    date: 2026-12-24
    category: Tools
    tools: Python · curses · PyPI
    name: Rename Directories
    description: Clean up a folder of messy filenames in one keyboard-driven review.
    image: /project-gallery/rd-batch.webp
    alt: Eight files selected for renaming, two left untouched
    note: Open source · macOS and Linux
    gallery:
      - image: /project-gallery/rd-review.webp
        alt: Current names beside proposed filenames
      - image: /project-gallery/rd-skip.webp
        alt: Keeping an original filename with Space
      - image: /project-gallery/rd-snake.webp
        alt: Preview using underscores
      - image: /project-gallery/rd-title.webp
        alt: Preview using title case and hyphens
      - image: /project-gallery/rd-keys.webp
        alt: Keyboard shortcuts
      - image: /project-gallery/rd-back.webp
        alt: Confirmation defaults to going back
      - image: /project-gallery/rd-confirm.webp
        alt: Confirming a batch of eight files
    story: >-
      I like keeping the files and folders on my computer organized. But whenever
      I participated in hackathons, I’d end up naming files and folders in a rush,
      with little consistency. I got tired of manually renaming them afterwards,
      so in 2021, I built a tool to automate the process.
    process: >-
      I built a command-line tool in Python that lets you rename multiple files
      and folders at once. You simply choose a folder and a naming format, such
      as “hello-world”, “hello_world”, or “Hello World”. In 2026, I rebuilt the
      tool to let users preview the changes, skip files they want to leave
      untouched, and rename the rest in one go. Everything runs locally on your
      computer.
    url: https://github.com/rchtgpt/rename-dirs
    extra: https://pypi.org/project/rename-dirs/
  - slug: rename-contacts
    date: 2026-12-24
    category: Apps
    tools: React Native · Expo · TypeScript · Swift
    name: Rename Contacts
    description: An iPhone app that finds messy names in your address book and lets you fix them in one pass.
    image: /project-gallery/rename-contacts-ios.webp
    alt: Rename Contacts showing proposed edits for sample names
    gallery:
      - image: /project-gallery/rename-contacts-pair.webp
        alt: Home and review screens in light and dark mode
    note: iOS · Interface previews
    story: >-
      I first tried to build this in Python in 2021. Five years later, I made an Apple Shortcut that asked me to select 900 contacts by hand. Then it suggested renaming someone to the exact same thing.
    process: >-
      So I built an iPhone app that starts by hiding everything it would leave alone. It skips familiar labels like “Didi” and “Mom,” shows extra spaces as dots, and lets me review the whole batch before saving. I can undo the last save while the app is open.
    url: https://github.com/rchtgpt/rename-contacts-ios
  - slug: visible-strings
    date: 2026-05-10
    category: Apps
    tools: React Native · Expo · Supabase
    name: Date Journal
    description: >-
      A shared journal for dates my girlfriend and i have been on + places we
      want to go.
    image: /project-gallery/date-journal.png
    alt: Date Journal showing a photo log of past dates and a wishlist on two iPhones.
    story: >-
      I built this for [Simar](https://simarhasteer.github.io/) and me. We had
      plenty of ideas for dates, but the list of things we wanted to do and the
      photos from the things we’d already done lived in different places.
    process: >-
      A wish can become a plan on the calendar. Once we’ve gone, we can turn it
      into a numbered entry with locations, a note, photos and videos. The
      journal groups everything by month so we can go back through it together.
  - slug: easyaisle
    date: 2024-07-27
    category: Apps
    tools: Kotlin · Esri Hackathon
    name: EasyAisle
    description: >-
      The android app converts a shopping list into a grocery store's indoor map
      route using ArcGIS Indoor.
    image: /project-gallery/easyaisle.webp
    note: Esri Hackathon · First place
    story: >-
      At the Esri Hackathon, we took on the part of grocery shopping that
      happens after you make a list. How do you find everything without doubling
      back through the aisles?
    process: >-
      I led the development of the idea and the mobile app. The app connects a
      shopping list to an indoor map and a route through the store. Our team placed
      first among 80 participants and presented to an audience of over 550.
    url: https://github.com/rchtgpt/EasyAisle
    extra: https://www.youtube.com/shorts/EIcqJpkKyv0
  - slug: blurred-ai
    date: 2024-02-17
    category: Apps
    tools: Python · TreeHacks
    name: BlurredAI
    description: A desktop app that masks sensitive details in AI prompts.
    image: /project-gallery/blurred-ai.webp
    youtube: https://youtu.be/O9Tb7jkQ7uI
    note: Built at TreeHacks
    story: >-
      We wanted to ask questions about a document without sending every
      sensitive information in it to a frontier model companies. Running a large
      model entirely on a laptop was expensive, so we split the work between two
      models.
    process: >-
      A smaller open-weight model running locally on the laptop replaces PII
      details and numbers before the prompt goes to better models at the time
      like GPT-4. The app uses the local context to put those details back into
      the response. We explored the approach with emails, legal text, and
      spreadsheets.
    url: https://github.com/rchtgpt/BlurredAI
  - slug: speak-ar
    date: 2023-10-14
    category: Apps
    tools: Flutter · Augmented reality · HackGT
    name: speakAR
    description: Describe an object out loud and see it in the room.
    image: /project-gallery/speak-ar.webp
    youtube: https://youtu.be/kMwfdIhDBbY
    story: >-
      Our team explored how someone could make a 3D scene without knowing how to
      model one. A spoken description is the starting point.
    process: >-
      The app pairs natural language processing with 3D generation. Once an
      object appears in the camera view, you can move around it and rotate it by
      touch. 
    gallery:
      - image: /project-gallery/speak-ar-2.webp
    url: https://github.com/rchtgpt/NL2AR
    extra: https://devpost.com/software/nl2ar
  - slug: captain-grok
    date: 2025-12-07
    category: Hardware
    tools: Python · WebSockets
    name: Captain Grok
    description: A voice-controlled drone that can do a flip on command.
    image: /project-gallery/captain-grok-team.webp
    alt: The Captain Grok team watches a DJI Tello hover at the xAI Hackathon.
    video: /project-gallery/captain-grok-demo.mp4
    poster: /project-gallery/captain-grok-demo.jpg
    captions: /project-gallery/captain-grok-demo.vtt
    youtube: https://youtu.be/HTVBVcilBCI
    gallery:
      - image: /project-gallery/captain-grok-talk.webp
        alt: A speaker joins the hackathon by video call on two screens above the audience.
    story: >-
      We built Captain Grok for the xAI Hackathon in December 2025. In the demo,
      Krish asks our DJI Tello to take off and do a flip. It happens so fast
      that we added a slow-motion replay at the end.
    process: >-
      We used speech recognition to turn instructions given over the phone into
      text. Grok translates that text into commands the drone can follow. Our
      web app shows the transcript alongside the drone’s live camera feed.
      We also built a test mode so we could try commands without flying the drone.
    url: https://github.com/rchtgpt/captain-grok
    extra: https://devpost.com/software/captain-grok
  - slug: ctrl-freak
    date: 2023-07-14
    category: Apps
    tools: "Flutter · Dart "
    name: Ctrl Freak
    description: A visual training log for tracking changes in muscle definition.
    image: /project-gallery/ctrl-freak-2.webp
    story: >-
      A workout log can tell you how much you lifted last week. We wanted a way
      to see how your body changed over the same stretch of time.
    process: >-
      I worked on the home screen, navigation and capture flow. The app
      organizes progress photos so you can revisit a particular muscle group
      over time.
    url: https://github.com/rchtgpt/ctrl_freaks
  - slug: gitg0
    date: 2020-11-17
    category: Tools
    tools: Node.js · npm
    name: gitg0
    description: A command-line companion for naming branches and commits.
    image: /project-gallery/gitg0.webp
    story: >-
      We kept repeating the same decisions whenever we started a branch or wrote
      a commit. I worked on a small CLI that turns a handful of answers into a
      consistent name and commit title.
    process: >-
      You can configure the format and include an emoji. I added checks for
      existing branch names and worked on the prompts, validation and
      configuration file.
    url: https://github.com/rchtgpt/gitg0
    extra: https://www.npmjs.com/package/gitg0
  - slug: soochit
    date: 2020-09-26
    category: Apps
    tools: Flutter · MLH Fellowship
    name: Soochit
    description: Medication reminders that start with a digital prescription.
    image: /project-gallery/soochit.webp
    story: >-
      Our team wanted patients to be able to leave a doctor’s appointment with
      their reminders already set. The prescription itself supplies the
      medication and timing information.
    process: >-
      I worked on the app and prescription screens during the MLH Fellowship.
      The patient can revisit previous prescriptions and see upcoming doses in
      one place.
    url: https://github.com/MLH-Fellowship/soochit
  - slug: kyt
    date: 2020-08
    category: Apps
    tools: Mobile design · Development
    name: "KYT —\_Know Your Traveler"
    description: A travel companion for coordinating with an agency.
    image: /project-gallery/kyt.webp
    story: >-
      We worked on KYT as travel started to change during the pandemic. It
      connected travelers with travel agencies through a mobile interface and a
      shared API.
    process: >-
      I helped design and develop the app, worked on fixes in the mobile
      codebase and helped outline how the service might operate as a business.
    url: https://www.behance.net/gallery/102612727/Kyt-Know-your-traveller
    extra: https://github.com/kyt-app/kyt-mobile
  - slug: cyber-congress
    date: 2021-04-18
    category: Design
    tools: Web design · Python
    name: Cyber Congress
    description: A place for students at Amity Gurgaon to report online harassment.
    image: /project-gallery/cyber-congress.webp
    story: >-
      I designed a site for our school’s Cyber Congress. Students needed to know
      who was on the team, what the group could help with and how to make a
      report.
    process: >-
      The home page introduces the group in plain language. The navigation keeps
      reporting and contacting the team within reach from the same screen.
    url: https://www.behance.net/gallery/119530969/Cyber-Congress-Web-app
  - slug: klear
    date: 2019-09-30
    category: Apps
    tools: Android · Machine learning
    name: Klear
    description: A mobile guide to sorting waste.
    image: /project-gallery/klear.webp
    story: >-
      We built Klear around a question that comes up at the bin. Where does this
      particular item go? The app uses image classification to help identify
      waste.
    process: >-
      I worked on the idea, interface, Android implementation and business
      model. The design puts common categories on the first screen.
    url: https://www.behance.net/gallery/94049941/Klear-Waste-Management-App
    extra: https://github.com/rchtgpt/klear-app
  - slug: mifos-cn
    date: 2019-12-05
    category: Open source
    tools: Android · Kotlin
    name: Mifos Mobile CN
    description: A redesign of a mobile banking app built on Fineract CN.
    image: /project-gallery/mifos-cn.webp
    story: >-
      During Google Code-in, I redesigned the app and started implementing the
      screens in Android. I worked on profiles, beneficiaries and transfers.
    process: >-
      I shared the mockups alongside the implementation so contributors could
      compare each screen with the intended design.
    gallery:
      - image: /project-gallery/mifos-cn-2.webp
    url: https://www.behance.net/gallery/94048127/Mifos-Mobile-CN
    extra: https://github.com/openMF/mifos-mobile-cn
  - slug: git-art
    date: 2026-12-23
    category: Tools
    tools: Git · GitHub Actions
    name: Contribution Art
    description: My name in the squares of a GitHub contribution graph.
    image: /project-gallery/git-art-contributions.png
    alt: Green squares spell “rachitgupta” across my GitHub contribution graph.
    background: "#212830"
    story: >-
      I treated the contribution calendar like a tiny canvas. Each weekday is a
      row and each week is a column.
    process: >-
      Dated commits place the letters of “rachitgupta” on the grid. The
      repository keeps the drawing workflows together.
    url: https://github.com/rchtgpt/contribution-art
  - slug: mifos-logo
    date: 2019-12
    category: Design
    tools: Identity · Icon design
    name: Mifos Pay logo
    description: A geometric monogram for a mobile wallet.
    image: /project-gallery/mifos-logo.webp
    story: >-
      I wanted the initials M and P to read as one continuous mark at app-icon
      size.
    process: " The M resonates two people shaking hands. The letter P depicts a wallet in it."
    url: https://www.behance.net/gallery/94043205/Mifos-Pay-Logo
    extra: https://github.com/openMF/mifos-pay/blob/dev/README.md
  - slug: certifyed
    date: 2020-10-24
    category: Tools
    tools: Python · PDF
    name: Certifyed
    description: A certificate generator for Tech Syndicate.
    image: /project-gallery/certifyed.webp
    story: >-
      Making a certificate is a design task. Making the same one for every name
      in a spreadsheet is a good job for a script.
    process: >-
      My Python tool fills in the details from a sheet and exports the
      certificates as individual PDFs.
    url: https://github.com/rchtgpt/certifyed
  - slug: robotronics
    date: 2020-08
    category: Design
    tools: Vector illustration
    name: Robotronics
    description: An illustrated event cover for a school tech symposium.
    image: /project-gallery/robotronics.webp
    story: >-
      I drew this for Robotronics, the annual technology symposium hosted by
      Tech Syndicate at Amity Gurgaon.
    process: >-
      The illustration was designed for a wide Facebook cover. I paired a
      programmer at a desk with three repetitions of the event name.
  - slug: ansh
    date: 2020-03
    category: Design
    tools: Vector portrait
    name: Ansh
    description: A portrait for a friend who inspired me.
    image: /project-gallery/ansh.webp
    story: >-
      I drew Ansh as a thank-you. His interests in astronomy and computer
      science gave the piece a personal starting point.
    process: >-
      The illustration uses a limited brown palette, round lights and a grid
      behind the figure.
    url: https://www.behance.net/gallery/94511873/Ansh-Vector-Project
  - slug: tedx
    date: 2019-12
    category: Design
    tools: Event identity · Print
    name: TEDx AISG46
    description: A visual identity across a school TEDx event.
    image: /project-gallery/tedx.webp
    story: >-
      As lead designer, I worked on the graphics for our school’s TEDx event in
      Gurgaon.
    process: >-
      The work ranged from large event banners and posters to speaker materials
      and mementos. The red and black treatment ties the different sizes
      together.
---
