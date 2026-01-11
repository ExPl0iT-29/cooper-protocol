# 🏛️ THE COOPER PROTOCOL

**Version:** 1.0 (Alpha)  
**Framework:** The Sheldon Cooper Legal & Social Operating System  
**Status:** Production-Ready (Pending Roommate Review Board Approval)  
**Established:** 2003 • Apartment 4A • Pasadena, California

---

## 📋 EXECUTIVE SUMMARY

*"I'm not crazy. My mother had me tested."*

**The Cooper Protocol** is a comprehensive legal framework and social operating system designed to govern the complex dynamics of cohabitation, interpersonal relationships, and apocalyptic contingencies. This application provides a systematic, scientifically-rigorous approach to roommate agreements, relationship management, friendship acquisition, and dispute resolution.

Unlike conventional legal systems that rely on "common sense" and "mutual understanding" (both of which are statistically unreliable), The Cooper Protocol operates on explicit, quantifiable rules that eliminate ambiguity and maximize domestic harmony.

---

## 🎯 PROJECT OVERVIEW

This is a React-based web application implementing **The Cooper Protocol**—a fictional but meticulously designed legal system inspired by the character Sheldon Cooper from *The Big Bang Theory*. The application provides:

- **Contract Generator**: Draft legally binding roommate and relationship agreements with customizable clauses
- **Friendship Algorithm**: A recursive, flowchart-based system for systematic friendship acquisition
- **Dispute Resolution**: Rock-Paper-Scissors-Lizard-Spock arbitration system
- **Strike Counter**: Behavioral enforcement system with automatic banishment protocols
- **Emotional Diagnostic**: Systematic approach to handling emotional roommates
- **Waiver System**: Guest indemnification forms and co-habitation riders

---

## 🛠️ TECHNICAL SPECIFICATIONS

### Technology Stack

| Component | Technology | Version | Purpose |
|-----------|-----------|---------|---------|
| **Frontend Framework** | React | ^18.3.1 | UI component library |
| **Build Tool** | Vite | ^5.4.19 | Fast development and production builds |
| **Language** | TypeScript | ^5.8.3 | Type-safe JavaScript |
| **Styling** | Tailwind CSS | ^3.4.17 | Utility-first CSS framework |
| **UI Components** | shadcn/ui (Radix UI) | Latest | Accessible, unstyled components |
| **Routing** | React Router | ^6.30.1 | Client-side routing |
| **State Management** | TanStack Query | ^5.83.0 | Server state management |
| **Form Handling** | React Hook Form | ^7.61.1 | Form state and validation |
| **Validation** | Zod | ^3.25.76 | Schema validation |

### System Requirements

- **Node.js**: v18.0.0 or higher (preferably v20+)
- **Package Manager**: npm, yarn, pnpm, or bun
- **Browser**: Modern browser with ES6+ support (Chrome 90+, Firefox 88+, Safari 14+)
- **Operating System**: Windows, macOS, or Linux (The Protocol is platform-agnostic)

### Architecture

```
cooper-protocol/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ui/              # shadcn/ui base components
│   │   ├── ClauseToggle.tsx # Contract clause selection
│   │   ├── FriendshipAlgorithm.tsx # Friendship wizard
│   │   ├── RPSLSpock.tsx    # Dispute resolution game
│   │   ├── KnockNotification.tsx # "Penny! Penny! Penny!" notifications
│   │   └── ...
│   ├── pages/               # Route components
│   │   ├── Index.tsx        # Landing page
│   │   ├── Contracts.tsx    # Contract generator
│   │   ├── Friendship.tsx   # Friendship algorithm
│   │   ├── Disputes.tsx     # RPSLS game
│   │   ├── Strikes.tsx      # Strike counter
│   │   ├── Diagnostic.tsx   # Emotional diagnostic
│   │   └── Waivers.tsx      # Waiver forms
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility functions
│   └── assets/              # Static assets (flags, images)
├── public/                  # Public assets
└── [config files]          # Vite, TypeScript, Tailwind configs
```

---

## 🚀 INSTALLATION & SETUP

### Prerequisites

Before proceeding, ensure you have:
1. Node.js installed (verify with `node --version`)
2. A package manager of your choice
3. A text editor (VS Code recommended, but not required)
4. An understanding that 72°F is the optimal room temperature

### Installation Steps

**Step 1: Clone the Repository**

```bash
git clone <repository-url>
cd "cooper protocol"
```

**Step 2: Install Dependencies**

```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

**Step 3: Start Development Server**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

The application will be available at `http://localhost:8080` (or the next available port).

**Step 4: Build for Production**

```bash
npm run build
```

The production build will be in the `dist/` directory.

**Step 5: Preview Production Build**

```bash
npm run preview
```

---

## 📚 FEATURE DOCUMENTATION

### 1. Contract Generator (`/contracts`)

**Purpose:** Generate legally binding roommate and relationship agreements.

**Features:**
- **Two Agreement Types:**
  - Roommate Agreement (for Leonard, etc.)
  - Relationship Agreement (for Amy, etc.)
- **Customizable Clauses:**
  - Disaster Clauses (Skynet, Godzilla, Zombie Contingency, etc.)
  - Future & Science Clauses (Time Travel, Bill Gates, CERN, etc.)
  - Daily Operations (Thermostat, Flag, Bathroom Schedule, etc.)
- **Legal Document Generation:**
  - Properly formatted legal document with preamble
  - Signature blocks for both parties
  - Official seal and document ID
  - Print-ready format

**Usage:**
1. Select agreement type (Roommate or Relationship)
2. Enter party names (Party A and Party B)
3. Toggle clauses on/off as needed
4. Click "Generate Legal Document"
5. Review, print, or modify as necessary

**Key Clauses:**

| Clause | Category | Description |
|--------|----------|-------------|
| **Skynet Clause** | Disaster | Help destroy evil AI |
| **Time Travel (Sec 8C)** | Future | First stop: 5 seconds after signing |
| **Section 9 (The Flag)** | Daily | Gold lion rampant on azure |
| **Clause 209** | Daily | The Nuclear Option (Mere Acquaintances) |
| **Booboos & Ouchies** | Relationship | Mandatory care for ill partner |
| **Hand-Holding Policy** | Relationship | Prohibited except Nobel Prize, cliff falling, flu shot |

---

### 2. Friendship Algorithm (`/friendship`)

**Purpose:** A recursive, scientifically-designed flowchart system for systematic friendship acquisition.

**Algorithm Flow:**

```
START
  ↓
Place Phone Call
  ↓
  ├─→ NO → END (No Answer)
  └─→ YES
      ↓
  Propose Shared Meal
      ↓
      ├─→ YES → SUCCESS
      └─→ NO
          ↓
      Hot Beverage?
          ↓
          ├─→ YES → SUCCESS
          └─→ NO
              ↓
          Recreational Activity
              ↓
          Interest Loop: "Do you like [Interest]?"
              ↓
              ├─→ YES → SUCCESS
              └─→ NO → Try next interest
                  ↓
              (If NO_COUNT > 5)
                  ↓
          Least Objectionable Activity
              ↓
          FRIENDSHIP ACQUIRED ✓
```

**Features:**
- Interactive flowchart visualization
- Step-by-step wizard interface
- Interest matching system (Model Trains, Klingon Boggle, etc.)
- Automatic fallback to "Least Objectionable Activity"
- Success/failure tracking

**Default Interests:**
- Model Trains
- Klingon Boggle
- Physics Documentaries
- Comic Book Reading
- Vintage Video Games
- Star Trek Marathons
- Rock-Paper-Scissors-Lizard-Spock
- Paintball

---

### 3. Dispute Resolution (`/disputes`)

**Purpose:** Settle disagreements through Rock-Paper-Scissors-Lizard-Spock arbitration.

**Rules:**

| Choice | Beats | Explanations |
|--------|-------|--------------|
| **Rock** | Scissors, Lizard | "Rock crushes Scissors" / "Rock crushes Lizard" |
| **Paper** | Rock, Spock | "Paper covers Rock" / "Paper disproves Spock" |
| **Scissors** | Paper, Lizard | "Scissors cuts Paper" / "Scissors decapitates Lizard" |
| **Lizard** | Paper, Spock | "Lizard eats Paper" / "Lizard poisons Spock" |
| **Spock** | Rock, Scissors | "Spock vaporizes Rock" / "Spock smashes Scissors" |

**Features:**
- Real-time game play
- Score tracking
- Cryptographic randomness (using `crypto.getRandomValues`)
- Visual choice indicators
- Victory/defeat/tie states

---

### 4. Strike Counter (`/strikes`)

**Purpose:** Behavioral enforcement system tracking violations of The Cooper Protocol.

**Rules:**
- Violations result in strikes
- **Strike Limit:** 3 strikes
- **Result:** Immediate banishment from premises
- Strikes are issued at Party A's sole discretion
- Appeals via Form SR-3 (generally denied)

**Features:**
- Visual strike counter (0-3)
- Automatic banishment notification at 3 strikes
- Strike history tracking
- Reset functionality

---

### 5. Emotional Diagnostic (`/diagnostic`)

**Purpose:** Systematic approach to handling emotional roommates and acquaintances.

**Algorithm:**

```
Is person crying?
  ├─→ YES → Offer Hot Beverage
  └─→ NO
      ↓
  Is it a documented crisis?
      ├─→ YES → Say "There, there."
      └─→ NO → Move on.
```

**Features:**
- Binary decision tree
- Step-by-step guidance
- Appropriate response suggestions
- Disclaimer about genuine human empathy

---

### 6. Waiver System (`/waivers`)

**Purpose:** Guest indemnification forms and co-habitation riders.

**Available Waivers:**

1. **Raj Indemnification Waiver**
   - Stern Face Affidavit
   - Fire Drill requirement
   - CPR competency check

2. **Co-Habitation Rider**
   - Triggered automatically if `Nights Stayed > 10`
   - Fridge space reduced to 33%
   - No brass or percussive instruments

3. **Beta Test License**
   - For new relationships
   - Bug report submission form
   - No "Reboots" (Breakups) allowed

---

## 🔐 SYSTEM CONSTANTS

The following values are hardcoded throughout the application:

| Constant | Value | Description |
|----------|-------|-------------|
| `THERMOSTAT_SETTING` | `72` (°F) | Optimal room temperature (if user inputs 73, show "Prime Number" fun fact) |
| `WIFI_PASSWORD` | `pennyisafreeloader` | No spaces |
| `SAFE_WORD` | `"Taylorcreek"` | Emotional safeword |
| `THE_SPOT_COORDS` | `(0,0,0,0)` | Relative to TV/Wind |
| `STRIKE_LIMIT` | `3` | Result: Banishment |
| `BATHROOM_SLOT` | `07:00-07:20` | Default bathroom time allocation |
| `KNOCK_COUNT` | `3` | Notifications ping 3 times ("Penny! Penny! Penny!") |

---

## 🎨 UI DIRECTIVES (The "Sheldon Touch")

### Design Principles

1. **Precision:** All measurements, temperatures, and coordinates must be exact
2. **Formality:** Legal documents use proper serif fonts and formal language
3. **Humor:** Sarcasm detectors and cheeky error messages
4. **References:** Subtle nods to The Big Bang Theory throughout

### UI Elements

- **The Knock:** Notifications ping 3 times (`Penny! Penny! Penny!`)
- **Sarcasm Sign:** Graphic that pops up when error messages are cheeky
- **Loading Screens:** 
  - "Consulting the Roommate Review Board..."
  - "Calibrating Sarcasm Detectors..."
  - "Initializing Friendship Protocol..."
- **The Flag:** Gold lion rampant on azure (Section 9)
- **Color Scheme:** 
  - Primary: Deep blue (azure)
  - Secondary: Gold (lion)
  - Accent: Protocol-specific colors

---

## 📖 USAGE EXAMPLES

### Example 1: Creating a Roommate Agreement

```typescript
// Navigate to /contracts
// Select "Roommate Agreement"
// Enter Party A: "Sheldon Cooper"
// Enter Party B: "Leonard Hofstadter"
// Enable clauses:
//   - Skynet Clause ✓
//   - Time Travel (Sec 8C) ✓
//   - Section 9 (The Flag) ✓
//   - Section 37B (Dentist) ✓
// Click "Generate Legal Document"
// Review and print
```

### Example 2: Using the Friendship Algorithm

```typescript
// Navigate to /friendship
// Enter friend name: "Penny"
// Click "Begin Algorithm"
// Follow flowchart:
//   1. Place call → YES
//   2. Propose meal → NO
//   3. Hot beverage → YES
// Result: Friendship established with "Hot Beverage" activity
```

### Example 3: Resolving a Dispute

```typescript
// Navigate to /disputes
// Select "Spock"
// Protocol selects "Rock"
// Result: "Spock vaporizes Rock"
// Victory is yours!
```

---

## 🧪 DEVELOPMENT

### Available Scripts

| Script | Command | Description |
|--------|---------|-------------|
| **Dev** | `npm run dev` | Start development server with HMR |
| **Build** | `npm run build` | Build for production |
| **Build (Dev)** | `npm run build:dev` | Build in development mode |
| **Preview** | `npm run preview` | Preview production build |
| **Lint** | `npm run lint` | Run ESLint |

### Code Style

- **TypeScript:** Strict mode enabled
- **ESLint:** Configured with React hooks rules
- **Prettier:** Not configured (use your preferred formatter)
- **Naming:** PascalCase for components, camelCase for functions

### Project Structure

```
src/
├── App.tsx              # Root component with routing
├── main.tsx             # Entry point
├── index.css            # Global styles
├── components/          # Reusable components
│   ├── ui/              # shadcn/ui components
│   └── [feature].tsx    # Feature-specific components
├── pages/               # Route components
├── hooks/               # Custom hooks
└── lib/                 # Utilities
```

---

## 🐛 KNOWN ISSUES & LIMITATIONS

1. **Time Travel Clause:** Currently cannot verify if time travel has been invented (pending future technology)
2. **Zombie Detection:** No automated zombie detection system (manual verification required)
3. **Bill Gates Invitation:** Cannot automatically detect invitations to Bill Gates' house
4. **CERN Location Tracking:** Requires manual location input (GPS integration pending)
5. **Emotional Empathy:** Diagnostic tool acknowledges limitations in genuine human empathy

---

## 🤝 CONTRIBUTING

**Before contributing, please note:**

1. All contributions must be reviewed by the Roommate Review Board
2. Any changes to the thermostat setting (72°F) will be rejected
3. Modifications to "The Spot" coordinates require unanimous approval
4. New clauses must be submitted via Form CP-AMEND-1
5. All disputes regarding contributions will be resolved via RPSLS

**Contribution Process:**

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-clause`)
3. Commit your changes (`git commit -m 'Add amazing clause'`)
4. Push to the branch (`git push origin feature/amazing-clause`)
5. Open a Pull Request
6. Wait for Roommate Review Board approval

---

## 📄 LICENSE

This project is licensed under **The Cooper Protocol License** (a fictional license for a fictional project).

**Terms:**
- This protocol is binding in all dimensions, timelines, and parallel universes
- Violations result in strikes
- Three strikes = banishment
- No warranty expressed or implied
- Use at your own risk (especially the Nuclear Option)

---

## 🙏 ACKNOWLEDGMENTS

- **Sheldon Cooper** (fictional character) for the inspiration
- **The Big Bang Theory** creators for the source material
- **shadcn/ui** for the excellent component library
- **React Team** for the framework
- **All Roommates** who have endured The Cooper Protocol in various forms

---

## 📞 SUPPORT

**For technical issues:**
- Check the documentation above
- Consult the Roommate Review Board
- Submit Form SR-3 (Strike Review Request) - generally denied

**For emotional support:**
- Use the Emotional Diagnostic tool (`/diagnostic`)
- Offer a hot beverage
- Say "There, there."

**For legal questions:**
- Review The Cooper Protocol Master Design Document
- Consult with Party A
- Remember: The decision of Party A is final

---

## 🎓 EDUCATIONAL NOTES

### Why 72°F?

72°F (22.2°C) is the optimal room temperature because:
- It's divisible by 2, 3, 4, 6, 8, 9, 12, 18, 24, and 36
- It's close to room temperature (68-72°F is the standard range)
- It's not 73°F (which is a prime number, but less optimal)

### Why Rock-Paper-Scissors-Lizard-Spock?

The traditional Rock-Paper-Scissors game has a 33.3% chance of ties. By adding two more options (Lizard and Spock), we:
- Reduce tie probability to 20%
- Increase strategic depth
- Make it more scientifically rigorous
- Reference a popular TV show

### Why Three Knocks?

Three is the smallest number that:
- Is greater than two (which is insufficient)
- Is less than four (which is excessive)
- Forms a pattern that is memorable and distinctive
- Mathematically optimal for notification systems

---

## 🔮 FUTURE ENHANCEMENTS

**Planned Features (Pending Approval):**

1. **AI Integration:** Automated clause suggestion based on living situation
2. **Mobile App:** Native iOS/Android apps (with proper notification sounds)
3. **Voice Commands:** "Hey Protocol, generate a roommate agreement"
4. **Blockchain:** Immutable contract storage (because why not?)
5. **Multi-language Support:** Translations for international roommates
6. **Integration with Smart Home:** Automatic thermostat enforcement
7. **Time Travel Verification:** When time travel is invented, automatic verification
8. **Zombie Detection API:** Real-time zombie detection (pending zombie apocalypse)

---

## 📊 STATISTICS

- **Total Clauses:** 30+ (Roommate + Relationship)
- **Algorithm Steps:** 8 (Friendship Algorithm)
- **RPSLS Choices:** 5
- **Strike Limit:** 3
- **Knock Count:** 3
- **Optimal Temperature:** 72°F
- **Dimensions Covered:** ∞

---

## 🎭 FINAL NOTES

*"I'm not crazy. My mother had me tested."*

This project is a tribute to the character Sheldon Cooper and the show *The Big Bang Theory*. It is intended for entertainment and educational purposes. While the legal framework is fictional, the code is real, functional, and ready for production use.

**Remember:**
- The Protocol is binding in all dimensions
- WiFi Password: `pennyisafreeloader` (no spaces)
- The Spot: `(0,0,0,0)` relative to TV/Wind
- Thermostat: 72°F (always)
- Three strikes = banishment

**Bazinga!**

---

*"In the beginning, there was nothing. And then God said, 'Let there be light.' And there was still nothing, but you could see it."*

**— The Cooper Protocol, Version 1.0 (Alpha)**

---

**Last Updated:** 2024  
**Maintained By:** The Roommate Review Board  
**Status:** Production-Ready (Pending Final Approval)  
**Version:** 1.0.0-alpha
