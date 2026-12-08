import { Table } from "@/components/pages/table";
import type { Block } from "@/components/pages/legal";
import { CALL_URL, CHAT_ENABLED, CONTACT, SITE_CHECK_ENABLED } from "@/lib/site";

/*
  Privacy policy (English version of cnr.tsx). DRAFT: needs a legal review before launch
  (pravno/pitanja-za-pravnika.md). Chat and booking are mentioned only once they exist.
  Checked on 1 December 2026 (sources in faza-12-lansiranje.md). Change both languages together.
*/
const Mail = () => <a href={`mailto:${CONTACT.emailEn}`}>{CONTACT.emailEn}</a>;
const call = Boolean(CALL_URL);

export const page = {
  title: "Privacy",
  description: "What data I collect on this site, why, who else sees it and how long I keep it.",
  updated: "Draft of 1 December 2026",
  sumLabel: "In short",
  sum: "I keep what you send me or enter when booking. I use it to reply to you and to contact you later with my proposals. I don't sell your data or give it to others for advertising. The site uses no tracking cookies.",
  tocLabel: "Contents",
};

export const blocks: Block[] = [
  { id: "ko", toc: "Who is responsible", title: "Who is responsible for your data", body: <p><b>Vladan Đurović</b> (private individual), Nikšić, Montenegro · <Mail /></p> },
  {
    id: "podaci", toc: "What I collect", title: "What I collect and why",
    body: (
      <>
        <Table
          head={["Source", "Data", "Why"]}
          rows={[
            ["Questionnaire", "name, email, phone (if you enter it), your answers and description, page language and time of sending", "to reply to you, send a proposal and contact you later with my proposals"],
            ...(CHAT_ENABLED ? [["Live chat", "messages and anything you write in them, the page you write from, the language and whether you opened booking from the chat", "to answer your questions, either me or my AI assistant"]] : []),
            ...(call ? [["Booking", "name, email, phone (if you enter it), what you write in the form, the chosen time and any changes to it", "to hold the call, keep a contact list and contact you later with my proposals"]] : []),
            ...(SITE_CHECK_ENABLED ? [["Website check", "website address, email and time of the request; of your IP address only an encrypted fingerprint, to limit the number of requests", "to make the report, send it to your email and follow up on it"]] : []),
            ["Analytics", "anonymous data: which page, which country, which device", "to know what is useful on the site, without tracking individuals and without cookies"],
          ]}
        />
        <p>To keep the form and the chat from being used for spam, the server counts submissions, messages and AI replies per IP address. These counters live only in server memory, are gone at the latest when the site is restarted, and the address is not written to the database.</p>
        <p>I collect no other data.</p>
      </>
    ),
  },
  {
    id: "osnov", toc: "Legal basis", title: "Legal basis and whether you have to give data",
    body: (
      <>
        <ul>
          <li><b>{call ? "The questionnaire and booking" : "The questionnaire"}:</b> your consent, which you give by ticking the box, and steps I take at your request before a possible contract. The consent covers keeping your data, replying and contacting you later. You can withdraw it at any time.</li>
          {CHAT_ENABLED && <li><b>Chat:</b> to answer your questions, at your request, before a possible contract.</li>}
          <li><b>Spam protection and anonymous analytics:</b> my legitimate interest in keeping the site secure and knowing what is useful on it.</li>
        </ul>
        <p>Giving data is voluntary. Without your name, email and consent I can&apos;t receive an inquiry through the questionnaire{call ? " or a booking through the booking form" : ""}. Phone and description are optional. If you don&apos;t want me to contact you later, tell me and I won&apos;t.{CHAT_ENABLED ? " The chat doesn't ask for your name or email." : ""}</p>
      </>
    ),
  },
  ...(CHAT_ENABLED ? [{
    id: "ai", toc: "AI assistant in chat", title: "AI assistant in chat",
    body: (
      <>
        <div className="ai-box"><p><b>Hermes, my AI assistant</b>, replies to the chat right away, and I can take over. This is also stated at the start of every conversation.</p></div>
        <p>While it is replying, the text of the conversation goes through my server to the OpenAI API, to write the reply. OpenAI doesn’t use data sent through its API to train models without my permission, and sharing data for training is switched off in my account. To detect abuse, it keeps those logs for up to 30 days, unless the law requires longer.</p>
        <p>This agent has no tools: it can’t see email, calendar or files. It deletes its saved copy of the conversation on my server after 7 days. In its technical logs on the same server, the beginnings of messages may remain longer.</p>
        <p>Hermes doesn’t make decisions for me: when a question needs my answer, it hands the conversation to me. Please don’t put sensitive data in the chat, such as passwords, card numbers or health information. If you are under 18, use the chat only with the consent of a parent or guardian.</p>
      </>
    ),
  }] : []),
  {
    id: "evidencija", toc: "Contact list", title: "Contact list and getting in touch later",
    body: (
      <>
        <p>I add contacts from the questionnaire{call ? " and from bookings" : ""} to my own spreadsheet (Google Sheets): email, name, phone, company or line of work, how you reached me, what you were interested in or what we worked on, the status of our work, appointment and contact dates, and short business notes.</p>
        <p>I use it to keep track of our work and to contact you later with my proposals. At any time you can write to <Mail /> and ask me to stop contacting you or to delete you.</p>
      </>
    ),
  },
  {
    id: "obradjivaci", toc: "Who else sees the data", title: "Who else sees the data (processors)",
    body: (
      <>
        <Table
          head={["Service", "What for", "Where"]}
          rows={[
            ["Hostinger", "website server", "EU (Netherlands)"],
            ["Google Workspace", "mailbox (a copy of every inquiry, and messages you send me, including replies to the confirmation), the spreadsheet with my contact list, calendar and Google Meet for booked calls", "also outside the EU, wherever Google and its subprocessors have facilities, with contractual safeguards"],
            ["Supabase", "database where inquiries and chat conversations are stored", "EU (Germany)"],
            ["Resend", "sending the confirmation email and a copy of the inquiry to me", "USA (EU–US Data Privacy Framework and Standard Contractual Clauses)"],
            ["Telegram", "notifying me of new inquiries, bookings and chat messages, including their contents; I also reply from there", "a company outside the EU; data may be processed outside the EU"],
            ...(CHAT_ENABLED ? [["OpenAI", "AI replies in chat", "USA and other countries outside the EU, under a data processing agreement with Standard Contractual Clauses"]] : []),
            ...(call ? [["Cal.com", "booking calls and sending the booking details to my site", "USA (EU–US Data Privacy Framework and Standard Contractual Clauses)"]] : []),
            ["Umami", "anonymous analytics, on my own server", "same as the server"],
          ]}
        />
        <p>Each of these services uses the data only to do its part of the job.</p>
      </>
    ),
  },
  {
    id: "klijenti", toc: "Client data", title: "Client data (reports and suggestions)",
    body: (
      <>
        <p>This page covers visitors to the site. If I monitor your website or Instagram analytics and send you reports, the system <b>only reads</b> your statistics: it publishes nothing and changes nothing. You can revoke access at any time.</p>
        <p>What exactly is processed, where and for how long is set out in a data processing agreement we sign before we start.</p>
      </>
    ),
  },
  {
    id: "rok", toc: "How long I keep it", title: "How long I keep your data",
    body: (
      <>
        <ul>
          {CHAT_ENABLED && <li><b>Chat conversations:</b> <b>30 days</b> from the last message. <b>6 months</b> if the conversation was handed to me, the AI assistant couldn&apos;t answer, I wrote to you, you opened booking from it, or you left your email earlier.</li>}
          <li><b>Inquiries in the site database:</b> <b>12 months</b> from sending. If we start working together, I keep the inquiry while we work together and for another <b>12 months</b> after that ends.</li>
          <li><b>Contact list (spreadsheet):</b> <b>5 years</b> from our last contact. I delete from it by hand.</li>
        </ul>
        <p>Chats and inquiries are deleted from the site database automatically; I delete the copies in my email and the Telegram notifications by hand, once a month. In email, the period for inquiries is counted from our last contact. Anything the law requires to be kept longer (for example, invoices) is kept as long as the law requires.</p>
      </>
    ),
  },
  {
    id: "prava", toc: "Your rights", title: "Your rights",
    body: (
      <>
        <p>At any time you can ask:</p>
        <ul><li>to see what data about you I hold,</li><li>to have it corrected,</li><li>to have it deleted,</li><li>that I stop using it.</li></ul>
        <p>Just write to <Mail />. I may ask you to confirm it’s you, and I’ll respond within 15 days at the latest. If you believe your data has been mishandled, you can also contact the Agency for Personal Data Protection and Free Access to Information of Montenegro, Bulevar revolucije 11, Podgorica, <a href="mailto:azlp@azlp.me">azlp@azlp.me</a>, <a href="https://www.azlp.me" target="_blank" rel="noopener noreferrer">azlp.me</a>.</p>
      </>
    ),
  },
  {
    id: "kolacici", toc: "Cookies", title: "Cookies",
    body: (
      <>
        <p>The site <b>sets no cookies</b>, so there is no cookie banner. Analytics (Umami) works without cookies. The booking page (Cal.com) is a separate site with its own rules.</p>
        <p>In your browser the site remembers your choice of light or dark theme and, if you use the chat, a random conversation key so you can see it when you come back. Your browser removes that key when you end the chat yourself, or at its next check if there has been no new message for 24 hours. After you send an inquiry it also briefly keeps the data for the thank-you page, which disappears when you close the tab.</p>
      </>
    ),
  },
  { id: "promjene", toc: "Changes", title: "Changes", body: <p>If these rules change, the new version and date will be published on this page.</p> },
];
