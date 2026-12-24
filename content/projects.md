---
label: 01 / after hours
heading: things i’ve *built.*
projects:
  - slug: visible-strings
    date: 2026-05-10
    category: Apps
    tools: React Native · Expo · Supabase
    name: the visible strings
    description: >-
      A shared journal for dates my girlfriend and i have been on + places we
      want to go.
    image: /project-gallery/visible-strings-15-pro-max.png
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
      I worked on the shopping list and bottom navigation. The app connects that
      list to a map and a route through the store. Our team placed first among
      80 participants and presented to an audience of over 550.
    url: https://github.com/rchtgpt/EasyAisle
    extra: https://www.youtube.com/shorts/EIcqJpkKyv0
  - slug: blurred-ai
    date: 2024-02-17
    category: Tools
    tools: Python · TreeHacks
    name: BlurredAI
    description: A desktop app that masks sensitive details in AI prompts.
    image: /project-gallery/blurred-ai.webp
    note: Built at TreeHacks
    story: >-
      We wanted to ask questions about a document without sending every name and
      number in it to a remote model. Running a large model entirely on a laptop
      was expensive, so we split the work between two models.
    process: >-
      A smaller model on the laptop replaces private details before the prompt
      goes to GPT-4. The app uses the local context to put those details back
      into the response. We explored the approach with emails, legal text and
      spreadsheets.
    url: https://github.com/rchtgpt/BlurredAI
  - slug: lancerate
    date: 2020-08
    category: Design
    tools: Product design · Research
    name: Lancerate
    description: A calculator for freelancers figuring out what to charge per hour.
    image: /project-gallery/lancerate.webp
    note: MINET Design · Second place
    story: >-
      An hourly rate sounds like a single number, but it’s a difficult one to
      pick when you’re starting out as a freelancer. I designed and tested a web
      app around that decision.
    process: >-
      I worked on the research, the brand and the business model. The interface
      uses a short sequence of questions to break the calculation into smaller
      decisions.
    gallery:
      - image: /project-gallery/lancerate-2.webp
    url: https://www.behance.net/gallery/103508665/Lancerate
  - slug: speak-ar
    date: 2023-10-14
    category: Apps
    tools: Flutter · Augmented reality
    name: speakAR
    description: Describe an object out loud and see it in the room.
    image: /project-gallery/speak-ar.webp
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
  - slug: ctrl-freak
    date: 2023-07-14
    category: Apps
    tools: Flutter · Dart
    name: Ctrl Freak
    description: A visual training log for tracking changes in muscle definition.
    image: /project-gallery/ctrl_freak.webp
    story: >-
      A workout log can tell you how much you lifted last week. We wanted a way
      to see how your body changed over the same stretch of time.
    process: >-
      I worked on the home screen, navigation and capture flow. The app
      organizes progress photos so you can revisit a particular muscle group
      over time.
    gallery:
      - image: /project-gallery/ctrl-freak-2.webp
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
    gallery:
      - image: /project-gallery/soochit-2.webp
      - image: /project-gallery/soochit-3.webp
    url: https://github.com/MLH-Fellowship/soochit
  - slug: mifos-pay
    date: 2023-07-10
    category: Open source
    tools: Android · Kotlin
    name: Mifos Pay
    description: A redesign of the steps between opening a wallet and confirming a payment.
    image: /project-gallery/mifos-pay.webp
    story: >-
      I contributed to the Android wallet over several years. My work included
      moving Java code to Kotlin across payments, receipts and QR codes.
    process: >-
      For the redesign, I worked through the sequence from sign-in and the home
      screen to choosing a wallet and checking a payment before confirming it.
    gallery:
      - image: /project-gallery/mifos-pay-2.webp
    url: https://github.com/openMF/mifos-pay
  - slug: captain-grok
    date: 2025-12-07
    category: Apps
    tools: Python · WebSockets
    name: Captain Grok
    description: A voice-controlled drone with a live camera feed.
    image: /project-gallery/captain-grok.webp
    story: >-
      The project connects a phone call to a DJI Tello. The web interface brings
      a transcript and the drone’s camera feed together so you can see what it
      heard and what it sees.
    process: >-
      The system uses speech recognition and Grok to interpret instructions. A
      mock mode lets the team test the interface without flying the drone.
    url: https://github.com/rchtgpt/captain-grok
  - slug: promptimizer
    date: 2025-12-04
    category: Research
    tools: Python · CLIP
    name: Promptimizer
    description: Comparing image generations from single and decomposed prompts.
    image: /project-gallery/promptimizer.webp
    story: >-
      What happens when a model is asked to render the same object from a
      different angle? This experiment compares a baseline prompt with one
      broken down into smaller parts.
    process: >-
      The evaluation script groups images by object, compares CLIP embeddings
      and exports the measurements as CSV and JSON. The sample images show how a
      familiar package changes between views.
    gallery:
      - image: /project-gallery/promptimizer-2.webp
      - image: /project-gallery/promptimizer-3.webp
    url: https://github.com/rchtgpt/novel-view-synthesis-prompt-decomposed
  - slug: sixa
    date: "2020"
    category: Design
    tools: Mobile interface · Illustration
    name: sixa
    description: A learning app concept with individual profiles for each book.
    image: /project-gallery/sixa.webp
    story: >-
      I explored how a student could switch between several books without losing
      their place. A book gets its own profile, with its chapters grouped
      underneath it.
    process: >-
      The design pairs a character-led introduction with a quieter reading view.
      A model of the Statue of Liberty illustrates how an object can introduce a
      topic.
    url: https://www.behance.net/gallery/106883561/sixa
  - slug: greenplate
    date: 2024-02-21
    category: Apps
    tools: Java · Android
    name: GreenPlate
    description: A kitchen inventory, recipe browser and shopping list in one app.
    image: /project-gallery/greenplate.webp
    story: >-
      We built GreenPlate for a software engineering course at Georgia Tech. The
      idea was to connect what you have in your kitchen with what you can cook
      and what you still need to buy.
    process: >-
      I worked on the profile and ingredient screens, loading recipes from the
      database, shopping list entries and tests around ingredient quantities.
    gallery:
      - image: /project-gallery/greenplate-2.webp
    url: https://github.com/rchtgpt/CS2340A_Team26
  - slug: hush
    date: "2020"
    category: Design
    tools: Research · Visual identity
    name: Hush
    description: A design study on the routines of new parents.
    image: /project-gallery/hush.webp
    story: >-
      We asked 11 new parents about the hardest parts of caring for a child. Ten
      mentioned sleep deprivation. That small survey gave us a concrete starting
      point for Hush.
    process: >-
      I explored a visual identity using a sleeping face, hanging stars and a
      plant. The color studies show how the same mark feels against different
      backgrounds.
    url: https://www.behance.net/gallery/107152265/Hush
  - slug: kyt
    date: 2020-08
    category: Apps
    tools: Mobile design · Development
    name: Kyt
    description: A travel companion for coordinating with an agency.
    image: /project-gallery/kyt.webp
    story: >-
      We worked on Kyt as travel started to change during the pandemic. It
      connected travelers with travel agencies through a mobile interface and a
      shared API.
    process: >-
      I helped design and develop the app, worked on fixes in the mobile
      codebase and helped outline how the service might operate as a business.
    gallery:
      - image: /project-gallery/kyt-2.webp
    url: https://www.behance.net/gallery/102612727/Kyt-Know-your-traveller
    extra: https://github.com/kyt-app/kyt-mobile
  - slug: ballon
    date: 2020-08
    category: Design
    tools: Branding · Research
    name: Ballon
    description: An election system designed around the constraints of 2020.
    image: /project-gallery/ballon.webp
    note: CORE Creative · First place
    story: >-
      Our brief was to rethink how elections could work during COVID-19. We
      explored letting people vote from home while keeping a physical process
      for people who needed it.
    process: >-
      I worked on understanding voters’ needs, the visual identity and the
      business side of the proposal.
    url: https://www.behance.net/gallery/103725981/Ballon-Elections-revamped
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
    gallery:
      - image: /project-gallery/klear-2.webp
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
    image: /project-gallery/git-art.webp
    story: >-
      I treated the contribution calendar like a tiny canvas. Each weekday is a
      row and each week is a column.
    process: >-
      Dated commits place the letters of “rachitgupta” on the grid. The
      repository keeps the drawing workflows together.
    url: https://github.com/rchtgpt/contribution-art
  - slug: polarization
    date: 2024-03-17
    category: Research
    tools: Python · Jupyter
    name: TikTok across languages
    description: >-
      A comparison of Hebrew and Arabic discussions of the Israel–Palestine
      conflict.
    image: /project-gallery/polarization.webp
    story: >-
      We studied how two language communities discussed the same conflict on
      TikTok. The project brought together video collection and hashtag
      analysis.
    process: >-
      Separate notebooks handle fetching videos and counting hashtags. The
      comparison keeps the two language samples distinct so differences in the
      source material stay visible.
    url: https://github.com/rchtgpt/LRLs-Polarization
  - slug: fitsnap
    date: 2024-10-30
    category: Apps
    tools: Flutter · Firebase
    name: FitSnap
    description: A photo feed for sharing workouts.
    image: /project-gallery/fitsnap.webp
    story: >-
      I explored what a BeReal-style check-in might look like for fitness. The
      central interaction is a quick post after a workout.
    process: >-
      I built a Flutter prototype with a sign-in screen, a shared feed and a
      post component that can be reused throughout the feed.
  - slug: fetch-list
    date: 2024-09-21
    category: Apps
    tools: Kotlin · Android
    name: Fetch List
    description: A study in making a long, messy list easier to scan.
    image: /project-gallery/fetch-list.webp
    story: >-
      I built a native Android client that filters out unnamed items, groups the
      rest by list ID and sorts the entries inside each group.
    process: >-
      I used color to mark the boundaries between groups. An MVVM architecture
      keeps data processing separate from how each row is drawn.
    gallery:
      - image: /project-gallery/fetch-list-2.webp
    url: https://github.com/rchtgpt/fetch-android-exercise
  - slug: nationality-guesser
    date: 2024-09-07
    category: Apps
    tools: Android · Georgia Tech
    name: Nationality Guesser
    description: An Android class exercise exploring a name prediction API.
    image: /project-gallery/nationality-guesser.webp
    story: >-
      I built the home screen and connected it to the API. I also worked on how
      the registration form behaves after a successful submission.
    process: >-
      The exercise displays a statistical guess from a name. It can’t establish
      a person’s actual nationality.
    gallery:
      - image: /project-gallery/nationality-guesser-2.webp
    url: https://github.com/adityakabu24/MAS_PA_1
  - slug: image-grid
    date: 2024-10-15
    category: Apps
    tools: Kotlin · Android
    name: Image Grid
    description: A photo grid with a favorites collection.
    image: /project-gallery/image-grid.webp
    story: >-
      I extended an Android starter project with an image grid and a way to save
      favorite photos.
    process: >-
      I also addressed the Gradle version issues that were getting in the way of
      running the project.
    url: https://github.com/rchtgpt/verkada-android-starter-code
  - slug: mifos-logo
    date: 2019-12
    category: Design
    tools: Identity · Icon design
    name: Mifos Pay logo
    description: A geometric monogram for a mobile wallet.
    image: /project-gallery/mifos-logo.webp
    story: >-
      I wanted the initials M and P to read as one continuous mark at app-icon
      size. I used a common stroke width and rounded turns to connect them.
    process: >-
      The design grew out of a study of Google’s icons. A simple blue field
      keeps the outline legible when the wordmark is removed.
    gallery:
      - image: /project-gallery/mifos-logo-2.webp
    url: https://www.behance.net/gallery/94043205/Mifos-Pay-Logo
  - slug: summit
    date: 2020-11-08
    category: Tools
    tools: JavaScript · NLP
    name: Summit
    description: A shorter way to read long blog posts.
    image: /project-gallery/summit.webp
    story: >-
      Paste in a blog link and Summit produces a shorter version. We used a
      language-processing approach that weighs words within each sentence.
    process: >-
      I worked on summarizing randomly selected Medium posts as well as articles
      submitted by readers. The results appear in a feed of cards.
    url: https://github.com/rchtgpt/summit
  - slug: woke-ux
    date: 2021-05-29
    category: Tools
    tools: Vue · Web design
    name: WokeUX
    description: A prototype for checking how inclusive a web design is.
    image: /project-gallery/woke-ux.webp
    story: >-
      I explored how a designer could review a site for inclusivity while it was
      still being built.
    process: >-
      The Vue prototype brings a measurement flow and design suggestions
      together so someone can go from an assessment to a change they can make.
  - slug: rename-dirs
    date: 2021-01-31
    category: Tools
    tools: Python · PyPI
    name: rename-dirs
    description: A batch rename tool born out of messy hackathon folders.
    image: /project-gallery/rename-dirs.webp
    story: >-
      When I’m in a hurry, I give every folder a slightly different name. After
      a few hackathons I got tired of fixing them one by one.
    process: >-
      I wrote a Python utility that applies a consistent naming style across
      directories, with options for capitalization, spaces and hyphens.
    url: https://github.com/rchtgpt/rename-dirs
    extra: https://pypi.org/project/rename-dirs/
  - slug: rename-contacts
    date: 2021-05-03
    category: Tools
    tools: Python
    name: Rename Contacts
    description: An experiment with consistent formatting for contact names.
    image: /project-gallery/rename-contacts.webp
    story: >-
      After working on directory names, I explored the same problem in an
      address book. The input is a set of names with different capitalization
      and separators.
    process: >-
      The prototype looks at how a single formatting choice could apply across a
      list of contacts.
  - slug: notion-tasks
    date: 2020-10-06
    category: Tools
    tools: Python · Automation
    name: Notion to Google Tasks
    description: A small script for moving to-dos between two apps.
    image: /project-gallery/notion-tasks.webp
    story: >-
      I wanted to capture tasks in Notion and keep them close to my calendar. I
      started a Python script to connect that list to Google Tasks.
    process: >-
      The project focuses on the handoff between the two lists and the work of
      entering the same task twice.
  - slug: tablot
    date: 2020-06-14
    category: Tools
    tools: Python · Discord
    name: Tablot
    description: A Discord bot that turns a public spreadsheet into a table in chat.
    image: /project-gallery/tablot.webp
    story: >-
      When someone drops a Google Sheets link into a conversation, Tablot reads
      the sheet and draws a text table in the channel.
    process: >-
      We built it to get familiar with discord.py. A server owner can also save
      a frequently used link under a shorter name.
    url: https://github.com/rchtgpt/tablot
  - slug: sheet-bot
    date: 2020-04-29
    category: Tools
    tools: Python · Discord
    name: Gsheet Bot
    description: A server roster exported to Google Sheets.
    image: /project-gallery/sheet-bot.webp
    story: >-
      I built this for events where Discord doubles as the participant list. The
      bot collects the members of a server and their roles.
    process: >-
      It puts the roster in a spreadsheet so organizers can sort and work with
      it outside the chat.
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
  - slug: kraft
    date: 2020-08-07
    category: Apps
    tools: Flutter · Product concept
    name: Kraft
    description: A community for sharing ways to reuse everyday things.
    image: /project-gallery/kraft.webp
    story: >-
      I worked on a DIY app concept where people could share ideas for materials
      they already had at home.
    process: >-
      The proposal brought video tutorials and written projects into one place,
      with a creator role for the people publishing them.
  - slug: oloid
    date: 2020-10-08
    category: Open source
    tools: Flutter · MLH Fellowship
    name: Oloid
    description: An exam app designed for unreliable internet connections.
    image: /project-gallery/oloid.webp
    story: >-
      Our team explored how a student could download an exam, work offline and
      sync their answers when a connection returned.
    process: >-
      I helped set up the project and built the first versions of the landing,
      login, sign-up and test management screens.
    url: https://github.com/MLH-Fellowship/Oloid
  - slug: the-road
    date: 2020-10-23
    category: Open source
    tools: Interactive fiction · MLH
    name: The Road Not Taken
    description: A branching story inspired by Robert Frost.
    image: /project-gallery/the-road.webp
    story: >-
      The game gives players a series of decisions that change the course of the
      story. Each new choice opens up another path.
    process: >-
      I contributed story branches to the game’s JSON files and edited the
      questions players see along the way.
    url: https://github.com/QEDK/the-road-not-taken
  - slug: health-monitor
    date: 2020-12-11
    category: Open source
    tools: Interface design
    name: Health Monitor
    description: An interface proposal for an at-home assessment app.
    image: /project-gallery/health-monitor.webp
    story: >-
      I contributed a work-in-progress redesign to Health Monitor, a project
      exploring preliminary assessments from home.
    process: >-
      My contribution focused on the user interface. The linked repository
      documents the wider team project.
    url: https://github.com/yashk2000/HealthMonitor
  - slug: mifos-mobile
    date: 2019-12-04
    category: Open source
    tools: Java · Android
    name: Mifos Mobile
    description: Small fixes to a mobile banking client.
    image: /project-gallery/mifos-mobile.webp
    story: >-
      I worked on a date picker that needed to retain the selected date and
      moved hard-coded labels out of Android layouts.
    process: >-
      These were focused contributions to the client app, part of my early work
      with the Mifos community.
    url: https://github.com/openMF/mifos-mobile
  - slug: field-officer
    date: 2019-12-09
    category: Open source
    tools: Java · Android
    name: Mifos Field Officer
    description: Making empty states match what’s in a customer account.
    image: /project-gallery/field-officer.webp
    story: >-
      I worked on a bug where the client charges screen said there were no
      charges even when entries were present.
    process: >-
      I also worked on the behavior of the profile photo action when there was
      no picture to remove.
    url: https://github.com/openMF/mifos-x-field-officer-app
  - slug: queria
    date: 2019-07-13
    category: Open source
    tools: Python · Web design
    name: Queria
    description: A collaborative search engine built during XINO’s open-source marathon.
    image: /project-gallery/queria.webp
    story: >-
      I proposed the name Queria and worked on the logo, landing page, dark
      theme and promotional material.
    process: >-
      My code contributions included an early crawler and the autocomplete menu
      for the search field.
    url: https://github.com/XINO-DPSR/open-source-marathon
  - slug: spot
    date: 2019-06-26
    category: Open source
    tools: Mobile UI · Firebase
    name: Spot
    description: An early mobile prototype for identifying plant diseases.
    image: /project-gallery/spot.webp
    story: >-
      I contributed to the interface and Firebase work on Spot, a team project
      exploring how to make plant disease identification available on a phone.
    process: >-
      My contributions were part of the early prototype, including screen design
      and fixes to the app.
    url: https://github.com/sync-x/spot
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
  - slug: tapestry
    date: 2020-04
    category: Design
    tools: Mobile design
    name: Tapestry
    description: A ten-hour design brief for a Canadian mobile wallet.
    image: /project-gallery/tapestry.webp
    story: >-
      The brief was to design an Android wallet from scratch for a local
      audience in Canada.
    process: >-
      I worked within a ten-hour window, carrying a common visual system across
      the account, transaction and navigation screens.
  - slug: election-poster
    date: 2020-08
    category: Design
    tools: Illustration · Print
    name: Election poster
    description: A student election poster inspired by crosswords.
    image: /project-gallery/election-poster.webp
    story: >-
      I designed a campaign poster for a student running for head girl. Her
      interest in crosswords gave me a way into the illustration.
    process: >-
      I paired a vector portrait with scattered letter tiles and tested several
      compositions for the campaign.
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
    gallery:
      - image: /project-gallery/ansh-2.webp
    url: https://www.behance.net/gallery/94511873/Ansh-Vector-Project
  - slug: self-portrait
    date: 2020-03
    category: Design
    tools: Vector illustration
    name: Self-portrait
    description: An experiment in drawing myself with flat shapes.
    image: /project-gallery/self-portrait.webp
    story: >-
      I started this portrait to practice vector illustration and ended up
      sharing it on Instagram.
    process: >-
      The glasses, silhouette and repeated line of type carry most of the
      expression.
    gallery:
      - image: /project-gallery/self-portrait-2.webp
    url: https://www.behance.net/gallery/94085181/Rachit-Gupta
  - slug: gci
    date: "2019"
    category: Research
    tools: Mifos · Google Code-in
    name: Google Code-in
    description: Design, engineering and financial inclusion research for Mifos.
    image: /project-gallery/gci.webp
    story: >-
      I documented 65 tasks from Google Code-in. Some involved Android fixes and
      wireframes, others involved researching digital financial services in
      different countries.
    process: >-
      I also designed this graphic for the collaboration between Google Code-in
      and Mifos. Several of the interface projects have their own entries here.
  - slug: directory
    date: 2019-12
    category: Design
    tools: Web design · Wireframes
    name: Mifos Partner Directory
    description: A new way to browse the Mifos partner network.
    image: /project-gallery/directory.webp
    story: >-
      I redesigned the directory and explored how individual organizations could
      have their own profile pages.
    process: >-
      The layout gives each partner a consistent entry and groups the
      information people need when comparing organizations.
  - slug: marketplace
    date: 2019-12
    category: Design
    tools: Web design · Prototyping
    name: Mifos App Store
    description: A marketplace interface for the Mifos ecosystem.
    image: /project-gallery/marketplace.webp
    story: >-
      I designed a web app for discovering tools built around Mifos. The brief
      called for something distinctive that contributors could also implement.
    process: >-
      I made a prototype to show the navigation and the relationship between the
      product cards and their detail views.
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
  - slug: blend
    date: 2019-10
    category: Design
    tools: Illustration · Mobile design
    name: Blend
    description: A retro makeup palette and mobile store concept.
    image: /project-gallery/blend.webp
    story: >-
      Our team explored how a cosmetics brand could make different communities
      feel welcome. I worked on audience research and illustrations of the
      makeup tools.
    process: >-
      I carried the colors and geometric forms of the palette through to the
      mobile shopping screens.
  - slug: portfolio
    date: 2024-01-16
    category: Design
    tools: Web design · CSS
    name: Portfolio iterations
    description: A collection of experiments with my own corner of the internet.
    image: /project-gallery/portfolio.webp
    story: >-
      I’ve rebuilt my site a few times, moving between separate design and
      development pages, minimal grids and a one-page introduction.
    process: >-
      In this version I tried hover highlights, a layered portrait and a profile
      picture that updated when my GitHub avatar changed.
    url: https://github.com/rchtgpt/portfolio-makeover
    extra: https://rchtgpt.github.io/portfolio-makeover/
  - slug: this-site
    date: 2026-12-22
    category: Tools
    tools: Next.js · Three.js
    name: This website
    description: A walking tour of my projects, photos and bookshelf.
    image: /portfolio-preview.png
    story: >-
      I wanted the site to feel like a walk through a few things I care about. A
      little illustrated version of me follows the reader from the first
      sentence to the New York skyline.
    process: >-
      The route adjusts to the text as the screen changes. Visitors can also
      leave a book on the shelf. I edit the underlying Markdown in Pages CMS.
    url: https://github.com/rchtgpt/rchtgpt.github.io
  - slug: election-chat
    date: 2020-08-28
    category: Tools
    tools: Dialogflow · HTML
    name: Election Q&A
    description: A conversational interface for questions about voting in India.
    image: /project-gallery/election-chat.webp
    story: >-
      I made a small web page around questions someone might have before an
      election. The examples cover polling dates, turnout and what happens if
      you skip a vote.
    process: >-
      The page suggests a few starting questions alongside a Dialogflow chat
      interface. It’s an early interface experiment, separate from the Ballon
      voting concept.
  - slug: cold-email
    date: 2020-08-28
    category: Design
    tools: HTML · Email
    name: Cold email template
    description: An HTML template for sending a first introduction.
    image: /project-gallery/cold-email.webp
    story: >-
      I made a reusable starting point for an introductory email. The format
      keeps the layout in one HTML file.
    process: >-
      It was a small exercise in how to present a short note with enough
      structure to scan quickly.
---
