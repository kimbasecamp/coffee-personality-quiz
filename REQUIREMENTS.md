# Coffee Personality Quiz - Requirements

## Project Overview
A personality quiz that helps Basecamp Coffee members discover their coffee identity and get personalized recommendations.

---

## Personality → Coffee Pairings

Five personality types, each mapped to a specific coffee drink:

| Personality | Coffee | Tagline |
|---|---|---|
| **Cozy Classic** | Medium Roast Drip | "Comfort in every cup" |
| **Sweet Enthusiast** | Caramel Latte | "Life's too short for bitter" |
| **Zen Minimalist** | Black Coffee, Single Origin | "Simple. Clean. Perfect." |
| **Artisan Snob** | Pour-Over, Single Origin | "You know what you like" |
| **Practical Pragmatist** | Large Drip, Whatever's Fresh | "Just make it work" |

---

## Result Display Style

**Selected: Show Percentages (Option B)**

Users will see all their results as percentages with explanations for each personality type. Example output:
```
You're:
- 40% Cozy Classic
- 25% Zen Minimalist
- 20% Sweet Enthusiast
- 10% Artisan Snob
- 5% Practical Pragmatist
```

---

## Visual Style

**Style: Warm & Cozy + Clean & Minimal (Hybrid)**

Combines:
- **From Warm & Cozy:** Earth tones, soft warmth, coffee-shop vibes, approachable feel
- **From Minimal & Clean:** Clean typography, whitespace, simple layout, modern sans-serif

**Color Palette:**
- Background: Soft cream/beige gradient (#F5EFE7 to #FAF6F1)
- Text primary: Rich brown (#5C3D2E)
- Accents: Warm tan (#D4A574), lighter tan (#9B7653)
- Borders: Soft warm gray (#E8D5C4)

**Key Features:**
- White cards on warm gradient background
- Subtle rounded corners (12px)
- Clear visual hierarchy with good spacing
- Soft shadows for depth
- Hover states with gentle color shifts
- Progress bar in accent color

---

## Visual Elements

**Icons:** Yes, include icons

Icons appear next to answer options to:
- Improve scannability and visual hierarchy
- Reduce cognitive load
- Increase engagement and completion rates
- Make the experience feel modern and polished

Example icons:
- 🌍 Adventure/exploration
- 🛋️ Cozy/comfort
- 👥 Social/community
- 🌙 Quiet/peaceful
- 📚 Learning/depth
- ☕ Coffee/ritual

**Images:** Skip for now - can add later during iteration if data shows value

---

## Quiz Questions & Answer Mapping

**Total Questions:** 6 (mix of pop culture, lifestyle, and quirky scenarios)

### Q1: You're planning your ideal Friday night. What sounds perfect?
- A) Trying that new experimental coffee bar downtown → **Artisan Snob**
- B) Home with a classic drip coffee and a good book → **Cozy Classic**
- C) Whatever keeps me alert and caffeinated - efficiency first → **Practical Pragmatist**
- D) A simple, quality espresso - minimal, perfect → **Zen Minimalist**
- E) Coffee with all the fixings - caramel, whip, the works → **Sweet Enthusiast**

### Q2: Your coffee order says something about you. What's yours?
- A) I rotate between single-origins depending on the roast date → **Artisan Snob**
- B) Large drip, whatever's ready - I'm not picky → **Practical Pragmatist**
- C) A warm cappuccino to share with friends → **Cozy Classic**
- D) Black coffee, nothing else needed → **Zen Minimalist**
- E) Caramel latte with extra whip → **Sweet Enthusiast**

### Q3: What Netflix show would you binge right now?
- A) A documentary about artisanal coffee sourcing → **Artisan Snob**
- B) A cozy sitcom I've seen before - comfort viewing → **Cozy Classic**
- C) Something sweet and feel-good → **Sweet Enthusiast**
- D) A minimalist thriller with zero fluff → **Zen Minimalist**
- E) Whatever's trending - I'll watch anything once → **Practical Pragmatist**

### Q4: How do you approach mornings?
- A) With intention - the perfect brew ritual → **Artisan Snob**
- B) Slowly, with a warm cup in hand → **Cozy Classic**
- C) With lots of sugar and sweetness to wake up → **Sweet Enthusiast**
- D) Simply and directly - get to it → **Zen Minimalist**
- E) As efficiently as possible - coffee and go → **Practical Pragmatist**

### Q5: Describe your ideal vacation.
- A) A coffee tour through specialty roasteries in a new city → **Artisan Snob**
- B) A cabin weekend with close friends and familiar comforts → **Cozy Classic**
- C) Somewhere tropical with sweet treats and indulgences → **Sweet Enthusiast**
- D) A solo retreat - peace and simplicity → **Zen Minimalist**
- E) Anywhere convenient that doesn't break the budget → **Practical Pragmatist**

### Q6: What does coffee mean to you?
- A) An art form - I respect the craft → **Artisan Snob**
- B) A ritual of comfort and warmth → **Cozy Classic**
- C) A delicious treat I love to enjoy → **Sweet Enthusiast**
- D) A clear, focused tool for clarity → **Zen Minimalist**
- E) Fuel - effective and straightforward → **Practical Pragmatist**

---

## Scoring Logic

**How it works:**
1. User answers all 6 questions
2. Each answer maps to one of 5 personalities
3. Count how many times each personality was selected
4. Calculate percentages: (count ÷ 6) × 100
5. Display all five personalities with their percentages and taglines
6. Show the top personality as the primary recommendation

---

## Technical Notes

- **Platform:** Web-based (HTML/CSS/JavaScript)
- **Style reference file:** `style-preview-final.html` in quiz-project folder
- **Result display:** Cards showing each personality with percentage, tagline, and coffee recommendation
- **No external dependencies required** - vanilla JS is fine
- **Mobile-friendly:** Responsive design that works on phones and tablets

---

## Success Criteria

- [x] 5 personality-to-coffee pairings selected
- [x] Result display style chosen (percentages)
- [x] Visual style finalized (warm & cozy + minimal)
- [x] Icons decision made (yes)
- [x] All 6 questions written with answer mappings
- [ ] Quiz built and tested
- [ ] Deployed to live URL

---

**Version:** 1.0
**Date:** April 8, 2026
**Status:** Requirements locked, ready for build phase
