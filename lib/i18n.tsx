"use client";

// Interface language. momenTUM is used by students who grew up here and by
// internationals who do not speak German yet, so every string exists twice.
//
// One entry per string, both languages next to each other, so the two of us
// can check a translation without jumping between files. `useT()` gives a
// component the function `t("some.key")`, and TypeScript rejects keys that do
// not exist here.

import { createContext, useContext, useEffect, useMemo } from "react";
import { langStore, useStore } from "./storage";
import type { Lang, Text } from "./types";

export const LANGUAGES: { value: Lang; label: string }[] = [
  { value: "en", label: "English" },
  { value: "de", label: "Deutsch" },
];

const STRINGS = {
  // --- navigation and shared ---
  "nav.today": { en: "Today", de: "Heute" },
  "nav.quests": { en: "Quests", de: "Quests" },
  "nav.group": { en: "Group", de: "Gruppe" },
  "nav.profile": { en: "Profile", de: "Profil" },
  "nav.label": { en: "Main navigation", de: "Hauptnavigation" },
  "common.loading": { en: "One moment…", de: "Einen Moment…" },
  "common.save": { en: "Save", de: "Speichern" },
  "common.cancel": { en: "Cancel", de: "Abbrechen" },
  "common.back": { en: "Back", de: "Zurück" },
  "common.studentProject": {
    en: "momenTUM is a student project and not an official TUM product.",
    de: "momenTUM ist ein Studienprojekt und kein offizielles Angebot der TUM.",
  },

  // --- difficulty ---
  "difficulty.easy": { en: "Easy", de: "Leicht" },
  "difficulty.medium": { en: "Medium", de: "Mittel" },
  "difficulty.bold": { en: "Bold", de: "Mutig" },

  // --- quest card ---
  "quest.solo": { en: "Sidequest", de: "Sidequest" },
  "quest.group": { en: "Group quest", de: "Gruppenquest" },
  "quest.accept": { en: "Accept", de: "Annehmen" },
  "quest.join": { en: "I'm in", de: "Ich bin dabei" },
  "quest.done": { en: "Mark as done", de: "Als erledigt markieren" },
  "quest.skip": { en: "Skip", de: "Überspringen" },
  "quest.swap": { en: "Swap", de: "Tauschen" },
  "quest.undo": { en: "Undo", de: "Rückgängig" },
  "quest.xp": { en: "+{xp} XP", de: "+{xp} XP" },
  "quest.norm": { en: "How it works here", de: "So läuft das hier" },
  "quest.state.completed": { en: "Done – nice one.", de: "Erledigt – schön." },
  "quest.state.skipped": {
    en: "Skipped. No problem.",
    de: "Übersprungen. Kein Problem.",
  },
  "quest.state.swapped": {
    en: "Swapped for another quest.",
    de: "Gegen einen anderen Quest getauscht.",
  },

  // --- momentum card ---
  "momentum.label": { en: "Your momentum", de: "Dein Momentum" },
  "momentum.level": { en: "Level {level}", de: "Level {level}" },
  "momentum.xpTotal": { en: "{xp} XP total", de: "{xp} XP insgesamt" },
  "momentum.bar": {
    en: "Momentum towards the next level",
    de: "Momentum bis zum nächsten Level",
  },
  "momentum.hint": {
    en: "{xp} XP to level {level}. Every quest is optional – skipping one costs nothing.",
    de: "{xp} XP bis Level {level}. Jeder Quest ist freiwillig – Überspringen kostet nichts.",
  },

  // --- today ---
  "today.greeting": { en: "Hi {name}", de: "Hi {name}" },
  "today.sub": { en: "One small step is enough.", de: "Ein kleiner Schritt reicht." },
  "today.sidequest": { en: "Today's sidequest", de: "Dein Sidequest heute" },
  "today.oneADay": {
    en: "One sidequest per day. Swap it as often as you like, or pick a different one on the Quests page.",
    de: "Ein Sidequest pro Tag. Tausche ihn so oft du willst, oder nimm auf der Quests-Seite einen anderen.",
  },
  "today.groupWeek": { en: "Your group this week", de: "Deine Gruppe diese Woche" },
  "today.joined": {
    en: "{joined} of {total} joined · {group}",
    de: "{joined} von {total} dabei · {group}",
  },
  "today.notAlone": {
    en: "Nobody has to go in alone.",
    de: "Niemand muss da allein hingehen.",
  },
  "today.seeGroup": { en: "See the group", de: "Zur Gruppe" },
  "today.notWell": {
    en: "Not feeling great today?",
    de: "Heute kein guter Tag?",
  },

  // --- quests page ---
  "quests.title": { en: "Sidequests", de: "Sidequests" },
  "quests.sub": {
    en: "Pick any one you like. New quests appear as soon as you finish some.",
    de: "Nimm, was dir passt. Sobald du welche abschließt, kommen neue dazu.",
  },
  "quests.filterLabel": {
    en: "Filter by difficulty",
    de: "Nach Schwierigkeit filtern",
  },
  "quests.all": { en: "All", de: "Alle" },
  "quests.more": { en: "Show more quests", de: "Mehr Quests anzeigen" },
  "quests.doneTitle": { en: "Done ({count})", de: "Erledigt ({count})" },

  // --- group ---
  "group.members": { en: "Members", de: "Mitglieder" },
  "group.membersCount": {
    en: "{count} new students · Campus {campus}",
    de: "{count} neue Studierende · Campus {campus}",
  },
  "group.thisWeek": { en: "Week {week}", de: "Woche {week}" },
  "group.when": { en: "Suggested time", de: "Vorschlag Zeit" },
  "group.where": { en: "Suggested place", de: "Vorschlag Ort" },
  "group.addedBy": { en: "Added by {who}", de: "Eingetragen von {who}" },
  "group.joined": { en: "joined", de: "dabei" },
  "group.notYet": { en: "not yet", de: "noch nicht" },
  "group.you": { en: "You", de: "Du" },
  "group.chat": { en: "Group chat", de: "Gruppenchat" },
  "group.chatIntro": {
    en: "momenTUM has no chat of its own. Paste the link to your group's chat (WhatsApp, Signal, Telegram) and everyone can open it from here.",
    de: "momenTUM hat keinen eigenen Chat. Füge den Link zum Chat deiner Gruppe ein (WhatsApp, Signal, Telegram), dann kommt man von hier aus hin.",
  },
  "group.chatLabel": { en: "Chat link", de: "Chat-Link" },
  "group.chatOpen": { en: "Open group chat", de: "Gruppenchat öffnen" },
  "group.chatChange": { en: "Change link", de: "Link ändern" },
  "group.chatSave": { en: "Save link", de: "Link speichern" },
  "group.chatInvalid": {
    en: "That does not look like a link. It should start with https://",
    de: "Das sieht nicht wie ein Link aus. Er sollte mit https:// anfangen.",
  },
  "group.safety": { en: "Trust and safety", de: "Vertrauen und Sicherheit" },
  "group.safetyNote": {
    en: "Only verified TUM students can join a group. If something feels wrong, you can block a member, report them to us, or leave the group.",
    de: "In eine Gruppe kommen nur verifizierte TUM-Studierende. Wenn sich etwas falsch anfühlt, kannst du jemanden blockieren, uns melden oder die Gruppe verlassen.",
  },
  "group.report": { en: "Report", de: "Melden" },
  "group.block": { en: "Block", de: "Blockieren" },
  "group.unblock": { en: "Unblock", de: "Blockierung aufheben" },
  "group.blocked": { en: "blocked", de: "blockiert" },
  "group.reported": { en: "reported", de: "gemeldet" },
  "group.reportTitle": { en: "Report {name}", de: "{name} melden" },
  "group.reportWhy": {
    en: "What happened? Only we see this.",
    de: "Was ist passiert? Das lesen nur wir.",
  },
  "group.reportSend": { en: "Send report", de: "Meldung senden" },
  "group.reportSent": {
    en: "Report saved. In this prototype it stays on your device and the project team looks at it with you. {name} is blocked for now.",
    de: "Meldung gespeichert. In diesem Prototyp bleibt sie auf deinem Gerät und das Projektteam schaut sie gemeinsam mit dir an. {name} ist vorerst blockiert.",
  },
  "group.leave": { en: "Leave group", de: "Gruppe verlassen" },
  "group.leaveConfirm": {
    en: "Leave this group? You can get a new one right away.",
    de: "Diese Gruppe verlassen? Du kannst sofort eine neue bekommen.",
  },
  "group.left": {
    en: "You left your group. Nothing was sent to the others.",
    de: "Du hast die Gruppe verlassen. Den anderen wurde nichts mitgeteilt.",
  },
  "group.findNew": { en: "Match me with a new group", de: "Neue Gruppe finden" },
  "group.waitingTitle": { en: "Looking for your group", de: "Wir suchen deine Gruppe" },
  "group.waitingBody": {
    en: "We put four to six new students from the same campus together. On Campus {campus} we do not have enough students yet, so your group is still forming. Your sidequests work in the meantime.",
    de: "Wir stellen Gruppen aus vier bis sechs neuen Studierenden vom selben Campus zusammen. Auf dem Campus {campus} sind noch nicht genug dabei, deine Gruppe entsteht also gerade. Deine Sidequests gehen in der Zwischenzeit weiter.",
  },
  "group.quietTitle": { en: "Quiet for two weeks", de: "Zwei Wochen ruhig" },
  "group.quietBody": {
    en: "Nobody in your group has taken a quest for two weeks. That happens – it is nobody's fault. Would you like a fresh group?",
    de: "In deiner Gruppe hat seit zwei Wochen niemand einen Quest angenommen. Das passiert – daran ist niemand schuld. Möchtest du eine neue Gruppe?",
  },
  "group.offersTitle": { en: "Other offers at TUM", de: "Weitere Angebote der TUM" },
  "group.offersBody": {
    en: "momenTUM does not replace what already exists. These people organise events for new students all year:",
    de: "momenTUM ersetzt nicht, was es schon gibt. Diese Stellen organisieren das ganze Jahr Angebote für neue Studierende:",
  },

  // --- profile ---
  "profile.title": { en: "Profile", de: "Profil" },
  "profile.sub": {
    en: "Your data stays minimal on purpose.",
    de: "Wir speichern absichtlich so wenig wie möglich.",
  },
  "profile.name": { en: "Name", de: "Name" },
  "profile.email": { en: "TUM address", de: "TUM-Adresse" },
  "profile.campus": { en: "Campus", de: "Campus" },
  "profile.program": { en: "Degree program", de: "Studiengang" },
  "profile.verifiedOn": {
    en: "Verified as a TUM student on {date}.",
    de: "Als TUM-Studierende:r verifiziert am {date}.",
  },
  "profile.interests": { en: "Interests", de: "Interessen" },
  "profile.interestsNone": {
    en: "You did not pick any interests yet.",
    de: "Du hast noch keine Interessen ausgewählt.",
  },
  "profile.interestsChange": { en: "Change interests", de: "Interessen ändern" },
  "profile.interestsWhy": {
    en: "Only used to match you with a group on your campus.",
    de: "Wird nur genutzt, um dich einer Gruppe auf deinem Campus zuzuordnen.",
  },
  "profile.settings": { en: "Settings", de: "Einstellungen" },
  "profile.language": { en: "Language", de: "Sprache" },
  "profile.calmMode": { en: "Calm mode", de: "Ruhiger Modus" },
  "profile.calmModeHint": {
    en: "Hides XP, levels and the progress bar. The quests stay the same.",
    de: "Versteckt XP, Level und den Fortschrittsbalken. Die Quests bleiben gleich.",
  },
  "profile.buddy": { en: "Open to being a buddy", de: "Als Buddy ansprechbar" },
  "profile.buddyHint": {
    en: "For students who already know their way around: we may ask you to join another group's quest. Nothing is ever sent without asking you first.",
    de: "Für Studierende, die sich schon auskennen: Wir fragen dich vielleicht, ob du den Quest einer anderen Gruppe begleitest. Ohne deine Zusage passiert nichts.",
  },
  "profile.stepsTitle": { en: "Your steps so far", de: "Deine Schritte bisher" },
  "profile.completed": { en: "Quests completed", de: "Quests erledigt" },
  "profile.boldCompleted": { en: "Bold quests completed", de: "Mutige Quests erledigt" },
  "profile.skipped": {
    en: "Quests skipped or swapped",
    de: "Quests übersprungen oder getauscht",
  },
  "profile.export": {
    en: "Download my quest log (anonymous)",
    de: "Mein Quest-Protokoll herunterladen (anonym)",
  },
  "profile.exportHint": {
    en: "A JSON file with one line per quest: difficulty, status and date. No name, no address, no quest text – this is the file we ask for in the evaluation, and sending it is your choice.",
    de: "Eine JSON-Datei mit einer Zeile pro Quest: Schwierigkeit, Status und Datum. Kein Name, keine Adresse, kein Questtext – diese Datei fragen wir für die Evaluation an, und ob du sie schickst, entscheidest du.",
  },
  "profile.account": { en: "Account", de: "Konto" },
  "profile.signOut": { en: "Sign out", de: "Abmelden" },
  "profile.resetProgress": { en: "Reset my progress", de: "Fortschritt zurücksetzen" },
  "profile.delete": {
    en: "Delete my account and all my data",
    de: "Konto und alle meine Daten löschen",
  },
  "profile.deleteConfirm": {
    en: "This deletes your account and all your quest progress. Continue?",
    de: "Damit werden dein Konto und dein ganzer Questfortschritt gelöscht. Weiter?",
  },
  "profile.privacy": { en: "Privacy", de: "Datenschutz" },
  "profile.privacyNote": {
    en: "momenTUM stores no location data. In this version your account and your progress never leave this browser.",
    de: "momenTUM speichert keine Standortdaten. In dieser Version verlassen dein Konto und dein Fortschritt diesen Browser nicht.",
  },
  "profile.privacyLink": { en: "Read the privacy notice", de: "Datenschutzhinweis lesen" },

  // --- support / counseling ---
  "support.title": { en: "If things get heavy", de: "Wenn es schwer wird" },
  "support.sub": {
    en: "momenTUM is a student project, not therapy and not a crisis service. These people are trained for it and they are free of charge.",
    de: "momenTUM ist ein Studienprojekt, keine Therapie und kein Krisendienst. Die folgenden Stellen sind dafür ausgebildet und kostenlos.",
  },
  "support.emergency": {
    en: "In an emergency call 112. You can reach TelefonSeelsorge around the clock and anonymously on 0800 111 0 111 or 0800 111 0 222.",
    de: "Im Notfall ruf 112. Die TelefonSeelsorge erreichst du rund um die Uhr und anonym unter 0800 111 0 111 oder 0800 111 0 222.",
  },
  "support.noPressure": {
    en: "Nothing you read here is logged, and nobody in your group is told that you opened this page.",
    de: "Nichts davon wird protokolliert, und niemand in deiner Gruppe erfährt, dass du diese Seite geöffnet hast.",
  },
  "support.alsoFine": {
    en: "Quests can wait. Taking a week off changes nothing here.",
    de: "Die Quests können warten. Eine Woche Pause ändert hier nichts.",
  },

  // --- landing ---
  "landing.tagline": {
    en: "The first weeks decide whether you build momentum or lose it.",
    de: "Die ersten Wochen entscheiden, ob du Momentum aufbaust oder verlierst.",
  },
  "landing.signIn": {
    en: "Sign in with your TUM address",
    de: "Mit TUM-Adresse anmelden",
  },
  "landing.open": { en: "Open the app", de: "App öffnen" },
  "landing.onlyTum": {
    en: "momenTUM is only open to verified TUM students: you sign in with your @tum.de or @mytum.de address.",
    de: "momenTUM ist nur für verifizierte TUM-Studierende: Du meldest dich mit deiner @tum.de- oder @mytum.de-Adresse an.",
  },
  "landing.problemTitle": { en: "The problem", de: "Das Problem" },
  "landing.problem1": {
    en: "Starting at university is the moment when loneliness hits hardest – there is no network yet.",
    de: "Der Studienstart ist der Moment, in dem Einsamkeit am stärksten trifft – es gibt noch kein Netzwerk.",
  },
  "landing.problem2": {
    en: "Existing offers are short (orientation days), huge one-time events, or only for specific groups.",
    de: "Bestehende Angebote sind kurz (Orientierungstage), große Einmal-Events oder nur für bestimmte Gruppen.",
  },
  "landing.problem3": {
    en: "Almost all of them expect you to approach others on your own, which is exactly the hard part.",
    de: "Fast alle setzen voraus, dass du andere von dir aus ansprichst – genau das ist der schwere Teil.",
  },
  "landing.howTitle": { en: "How it works", de: "So funktioniert es" },
  "landing.groupTitle": { en: "A small fixed group", de: "Eine kleine feste Gruppe" },
  "landing.groupBody": {
    en: "Four to six new students from your campus with overlapping interests. Every week one shared challenge, so nobody has to go in alone.",
    de: "Vier bis sechs neue Studierende von deinem Campus mit ähnlichen Interessen. Jede Woche eine gemeinsame Aufgabe, damit niemand allein hingehen muss.",
  },
  "landing.soloTitle": { en: "One step at a time", de: "Ein Schritt nach dem anderen" },
  "landing.soloBody": {
    en: "Small challenges you do alone, from \"say hi in the Mensa line\" to \"invite two people to lunch\". They grow slowly with you.",
    de: "Kleine Aufgaben für dich allein, von „Sag Hallo in der Mensaschlange“ bis „Lade zwei Leute zum Essen ein“. Sie wachsen langsam mit dir.",
  },
  "landing.neverTitle": {
    en: "What momenTUM will never do",
    de: "Was momenTUM nie tun wird",
  },
  "landing.never1": {
    en: "Pressure you: every quest is optional, skippable and swappable.",
    de: "Dich drängen: Jeder Quest ist freiwillig, überspringbar und tauschbar.",
  },
  "landing.never2": {
    en: "Ask for proof: you tick quests off yourself.",
    de: "Beweise verlangen: Du hakst Quests selbst ab.",
  },
  "landing.never3": {
    en: "Track where you are: no location data, ever.",
    de: "Verfolgen, wo du bist: niemals Standortdaten.",
  },
  "landing.never4": {
    en: "Keep you hooked: the goal is that you stop needing the app.",
    de: "Dich festhalten: Das Ziel ist, dass du die App nicht mehr brauchst.",
  },
  "landing.footer": {
    en: "momenTUM is a student project for the TUM course Human-Centered AI Design. It is not an official TUM product.",
    de: "momenTUM ist ein Studienprojekt für den TUM-Kurs Human-Centered AI Design und kein offizielles Angebot der TUM.",
  },

  // --- sign in ---
  "signin.tagline": {
    en: "Sign in with your TUM address. Only verified students can join.",
    de: "Melde dich mit deiner TUM-Adresse an. Mitmachen können nur verifizierte Studierende.",
  },
  "signin.emailLabel": { en: "TUM email address", de: "TUM-E-Mail-Adresse" },
  "signin.domains": {
    en: "We only accept @tum.de and @mytum.de. That is how we know everyone here really studies at TUM.",
    de: "Wir akzeptieren nur @tum.de und @mytum.de. So wissen wir, dass hier wirklich nur TUM-Studierende sind.",
  },
  "signin.consent": {
    en: "I have read the privacy notice and agree that momenTUM stores the data listed there for this student project.",
    de: "Ich habe den Datenschutzhinweis gelesen und bin damit einverstanden, dass momenTUM die dort genannten Daten für dieses Studienprojekt speichert.",
  },
  "signin.consentLink": { en: "Privacy notice", de: "Datenschutzhinweis" },
  "signin.consentMissing": {
    en: "Please read the privacy notice and tick the box – without that we cannot store anything for you.",
    de: "Bitte lies den Datenschutzhinweis und setz das Häkchen – ohne das können wir nichts für dich speichern.",
  },
  "signin.sendCode": { en: "Send me a code", de: "Code schicken" },
  "signin.badEmail": {
    en: "Please use your TUM address – it ends in @tum.de or @mytum.de.",
    de: "Bitte nimm deine TUM-Adresse – sie endet auf @tum.de oder @mytum.de.",
  },
  "signin.sentTo": { en: "We sent a code to {email}.", de: "Wir haben einen Code an {email} geschickt." },
  "signin.demoCode": {
    en: "Demo version: your code is {code}",
    de: "Demo-Version: Dein Code ist {code}",
  },
  "signin.codeLabel": { en: "Six digit code", de: "Sechsstelliger Code" },
  "signin.confirm": { en: "Confirm", de: "Bestätigen" },
  "signin.badCode": {
    en: "That code does not match. Have another look.",
    de: "Der Code passt nicht. Schau noch einmal.",
  },
  "signin.otherAddress": {
    en: "Use a different address",
    de: "Andere Adresse verwenden",
  },
  "signin.what": { en: "What is momenTUM?", de: "Was ist momenTUM?" },

  // --- onboarding ---
  "welcome.title": { en: "Welcome", de: "Willkommen" },
  "welcome.sub": {
    en: "Five questions, then you are in. You can change all of it later.",
    de: "Fünf Fragen, dann bist du drin. Du kannst alles später ändern.",
  },
  "welcome.nameLabel": {
    en: "What should people call you?",
    de: "Wie sollen dich die anderen nennen?",
  },
  "welcome.campusLabel": { en: "Your campus", de: "Dein Campus" },
  "welcome.programLabel": { en: "Degree program", de: "Studiengang" },
  "welcome.programPlaceholder": {
    en: "B.Sc. Mechanical Engineering",
    de: "B.Sc. Maschinenwesen",
  },
  "welcome.languageLabel": {
    en: "Language of the app",
    de: "Sprache der App",
  },
  "welcome.interestsLabel": { en: "What are you into?", de: "Was machst du gern?" },
  "welcome.interestsWhy": {
    en: "Only used to match you with a group on your campus. You can change this later on your profile.",
    de: "Wird nur genutzt, um dich einer Gruppe auf deinem Campus zuzuordnen. Du kannst das später im Profil ändern.",
  },
  "welcome.start": { en: "Start", de: "Los" },
  "welcome.signedInAs": {
    en: "Signed in as {email}. We store no location data, and you can delete your account on the profile page at any time.",
    de: "Angemeldet als {email}. Wir speichern keine Standortdaten, und du kannst dein Konto jederzeit im Profil löschen.",
  },
  "welcome.nothingHere": { en: "Nothing to set up here.", de: "Hier gibt es nichts einzurichten." },
  "welcome.openApp": { en: "Open momenTUM", de: "momenTUM öffnen" },
  "welcome.signIn": { en: "Sign in", de: "Anmelden" },

  // --- privacy notice ---
  "privacy.title": { en: "Privacy notice", de: "Datenschutzhinweis" },
  "privacy.intro": {
    en: "momenTUM is a student project in the TUM course Human-Centered AI Design. We are two students, not the university. Please read this before you sign in.",
    de: "momenTUM ist ein Studienprojekt im TUM-Kurs Human-Centered AI Design. Wir sind zwei Studierende, nicht die Universität. Bitte lies das, bevor du dich anmeldest.",
  },
  "privacy.storedTitle": { en: "What we store", de: "Was wir speichern" },
  "privacy.stored1": {
    en: "Your TUM email address – it is the only proof that you study at TUM.",
    de: "Deine TUM-E-Mail-Adresse – sie ist der einzige Nachweis, dass du an der TUM studierst.",
  },
  "privacy.stored2": {
    en: "The name you want to be called, your campus, your degree program, your interests and your language. We need these to put you in a group.",
    de: "Den Namen, mit dem du angesprochen werden willst, deinen Campus, deinen Studiengang, deine Interessen und deine Sprache. Das brauchen wir für die Gruppenzuordnung.",
  },
  "privacy.stored3": {
    en: "One row per quest: which quest, whether you accepted, completed, skipped or swapped it, and when. This is what we look at in the evaluation.",
    de: "Eine Zeile pro Quest: welcher Quest, ob du ihn angenommen, erledigt, übersprungen oder getauscht hast, und wann. Das schauen wir uns in der Evaluation an.",
  },
  "privacy.neverTitle": { en: "What we never store", de: "Was wir nie speichern" },
  "privacy.never1": {
    en: "No location data. The app never asks where you are.",
    de: "Keine Standortdaten. Die App fragt nie, wo du bist.",
  },
  "privacy.never2": {
    en: "No photos and no proof of any kind. You tick quests off yourself.",
    de: "Keine Fotos und keine Nachweise. Du hakst Quests selbst ab.",
  },
  "privacy.never3": {
    en: "Nothing about the people you talk to during a quest.",
    de: "Nichts über die Menschen, die du bei einem Quest ansprichst.",
  },
  "privacy.whereTitle": { en: "Where the data is", de: "Wo die Daten liegen" },
  "privacy.whereBody": {
    en: "In this version everything stays in your own browser (local storage) and never reaches a server. When we add accounts for the field test, the database will be hosted in the EU and only you and your group will be able to see your rows.",
    de: "In dieser Version bleibt alles in deinem Browser (Local Storage) und erreicht keinen Server. Wenn wir für den Feldtest Konten einbauen, liegt die Datenbank in der EU, und deine Zeilen sehen nur du und deine Gruppe.",
  },
  "privacy.rightsTitle": { en: "Your choice", de: "Deine Entscheidung" },
  "privacy.rightsBody": {
    en: "Taking part is voluntary. You can stop at any moment, and \"Delete my account and all my data\" on the profile page removes everything immediately. Study data is deleted after the evaluation at the end of the course.",
    de: "Die Teilnahme ist freiwillig. Du kannst jederzeit aufhören, und „Konto und alle meine Daten löschen“ im Profil entfernt sofort alles. Studiendaten werden nach der Evaluation am Kursende gelöscht.",
  },
  "privacy.helpTitle": { en: "Not a health service", de: "Kein Gesundheitsangebot" },
  "privacy.helpBody": {
    en: "momenTUM makes no therapeutic claims. If you are not doing well, the counseling contacts are in your profile and on the support page.",
    de: "momenTUM macht keine therapeutischen Versprechen. Wenn es dir nicht gut geht, findest du die Beratungskontakte im Profil und auf der Hilfe-Seite.",
  },
  "privacy.contactTitle": { en: "Questions", de: "Fragen" },
  "privacy.contactBody": {
    en: "Ask us in the course, or write to the address we gave you when we invited you to the test.",
    de: "Frag uns im Kurs oder schreib an die Adresse, die wir dir bei der Einladung zum Test genannt haben.",
  },
} as const;

export type StringKey = keyof typeof STRINGS;

/** Fills {name} style slots. */
function fill(template: string, vars?: Record<string, string | number>) {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
}

type Translate = (
  key: StringKey,
  vars?: Record<string, string | number>,
) => string;

type LanguageValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translate;
  /** Picks the right side of a two-language text, e.g. a quest title. */
  text: (value: Text) => string;
};

const LanguageContext = createContext<LanguageValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useStore(langStore);

  // Screen readers and the browser's own translation need the real language.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LanguageValue>(
    () => ({
      lang,
      setLang: (next: Lang) => langStore.save(next),
      t: (key, vars) => fill(STRINGS[key][lang], vars),
      text: (value: Text) => value[lang],
    }),
    [lang],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

function useLanguage(): LanguageValue {
  const value = useContext(LanguageContext);
  if (!value) {
    throw new Error("useLanguage must be used inside a LanguageProvider");
  }
  return value;
}

/** `const t = useT()` and then `t("nav.today")`. */
export function useT(): Translate {
  return useLanguage().t;
}

/** Everything about the language: the value, the setter and `text()`. */
export function useLang(): LanguageValue {
  return useLanguage();
}

/** Outside React (e.g. in a download file name). */
export function currentLang(): Lang {
  return langStore.get();
}
