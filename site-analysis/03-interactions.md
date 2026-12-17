# Every button and what it does

The live home page has 156 links and 15 buttons. They reduce to the groups below. Every internal link on the home page (152) and on all seven venture pages (79) was clicked on 17 December 2026. All of them go where they say. The tabs, essays, menu and form were tested too. Nothing was sent: the form's email step was blocked during the test.

## Calls to action

Most lead to the form with fields already chosen.

| Button | Where | Result | Why it is there |
|---|---|---|---|
| Start a conversation | Header, menu, footer, essays | Form, nothing pre-filled | Always-visible contact |
| Find your channel | Hero | Partner section | Sorts visitors by who they are |
| Explore the frontiers | Hero | Frontiers section | For people who want the technology first |
| An entrepreneur / A startup / Industry or an MSME / An individual innovator / An institution | "I'm here as" strip | Partner section with that tab open | Shortcut to the right offer |
| Talk to our specialists | Frontiers | Form: "Access expertise or R&D services" | Sells consulting |
| Open for co-development | Quantum, Bio and Health cards | Form: "Co-develop a product" | Fills in for frontiers with no venture yet |
| See the sand-to-chip roadmap | Semiconductor card | Semiconductors section | Cross-link |
| Build a semiconductor industry with us | Semiconductors | Form: "Build or co-found a venture" | Founder lead |
| See Semiconductor Tech | Semiconductors | Semiconductor card | Cross-link back |
| License an idea | Ideas and IP | Form: "License a technology" | Outbound IP |
| Bring your IP to us | Ideas and IP | Form: "Protect and grow my IP" | Inbound IP |
| Start an indigenisation enquiry | R&D support | Form: "Indigenise a component or product" | Manufacturer lead |
| Claim a technology to build | Partner, Entrepreneurs | Form: Entrepreneur + venture | Segment lead |
| Co-build with our labs | Partner, Startups | Form: Startup + co-develop | Segment lead |
| Bring us a problem | Partner, Industries | Form: Industry + indigenise | Segment lead |
| Pitch your idea | Partner, Individuals | Form: Individual + IP | Segment lead |
| Translate your research | Partner, Institutions | Form: Institution + co-develop | Segment lead |
| Your venture | Ventures grid | Form: "Build or co-found a venture" | Open slot in the portfolio |

## Venture page buttons

Each page has a main button (top and bottom), "Become a channel partner" (top) and "See engagement models" (bottom, goes to Partner).

| Venture | Main button | Form pre-fill |
|---|---|---|
| Gas Plasma Synthesizer | Propose a feedstock trial | Pilot + venture |
| TerraVigil | Request a pilot | Pilot + venture |
| Crosscheck | Join the launch list | Pilot + venture |
| A-Mart | Partner in your region | Channel + venture |
| iKomai | Launch iKomai in your area | Channel + venture |
| Hands-On Science Kits | Become a kit distributor | Channel + venture |
| Water Recyclers | Book a site assessment | Pilot + venture |

Also on each page: breadcrumb (Home / Ventures / name), links to its frontiers, and previous, all and next ventures. The order loops round.

## Partner tabs

Five pill tabs swap one panel. Arrow keys, Home and End work. Clicking a tab does not change the URL, so a tab can only be shared by writing `/partner?role=...` by hand.

## Essays

"Read the essay" opens a pop-up over the page with the title, summary, five paragraphs and a contact button. Close with the button, Escape or a click outside. Essays have no URL, so they cannot be shared or found by search.

## Ventures grid cards

The whole card is clickable, not just the title.

## Enquiry form

1. Pre-filled from whichever button was clicked.
2. On submit, empty or wrong fields turn pink with a message, and focus jumps to the first one.
3. If valid, **no data goes to a server.** The script writes an email and opens the visitor's own email app, addressed to bhavishwa2025@gmail.com.
4. The form is replaced by "Your email is ready" with the text and three buttons: Open in email app, Copy enquiry, Edit enquiry (returns with everything still filled in).

Example of the email it writes:

```
Subject: Enquiry from Test Person: Pilot or buy a Bhavishwa product (TerraVigil)

Name: Test Person
Email: test@example.com
I'm here as: Startup
I'd like to: Pilot or buy a Bhavishwa product
Venture: TerraVigil

Message:
Test message

Sent from the Bhavishwa website
```

## Automatic behaviour

| Thing | Behaviour |
|---|---|
| "Now building in ..." | Swaps through the 13 frontiers every 2.2 seconds |
| Frontier ticker | Scrolls sideways, pauses on hover |
| Manifesto ticker | Scrolls sideways, does not pause |
| Menu highlight | Follows the section in the middle of the screen |
| Illustrations | Animate only while on screen |
| Colour theme | Follows the device's light or dark setting. There is no switch. |
| Back and forward | Work, by scrolling to the earlier section |
