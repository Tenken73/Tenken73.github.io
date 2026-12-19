/**
 * contact.js
 * Contact form. When data/site.json has a contactFormEndpoint (for example
 * a Formspree form URL) messages are posted there; until then the form opens
 * the visitor's email app with the message filled in.
 * Author: JeQa Powe · License: MIT
 */

const CONTACT_EMAIL = "jeqa.powe@outlook.com";

function toggleReplyFields(form) {
  const replyBy = form.elements.replyBy.value;
  form.querySelectorAll("[data-reply-fields]").forEach((group) => {
    group.hidden = group.dataset.replyFields !== replyBy;
  });
  form.elements.email.required = replyBy === "email";
  form.elements.phone.required = replyBy === "phone";
}

function describeMessage(form) {
  const data = new FormData(form);
  const lines = [`Name: ${data.get("name")}`, `Reply by: ${data.get("replyBy")}`];
  if (data.get("replyBy") === "email") lines.push(`Email: ${data.get("email")}`);
  else {
    lines.push(`Phone: ${data.get("phone")}`);
    const times = data.getAll("bestTime");
    if (times.length) lines.push(`Best time: ${times.join(", ")}`);
  }
  lines.push("", String(data.get("message")));
  return lines.join("\n");
}

async function sendToFormService(form, endpoint) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: new FormData(form),
  });
  if (!response.ok) throw new Error(`Form service returned ${response.status}`);
}

function openEmailDraft(form) {
  const subject = encodeURIComponent(`Portfolio message from ${form.elements.name.value}`);
  const body = encodeURIComponent(describeMessage(form));
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

export function setUpContactForm(site) {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("contact-status");

  form.addEventListener("change", (event) => {
    if (event.target.name === "replyBy") toggleReplyFields(form);
  });
  toggleReplyFields(form);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!site.contactFormEndpoint) {
      openEmailDraft(form);
      status.textContent = "Your email app should open with the message ready to send.";
      return;
    }
    const submitButton = form.querySelector("[type=submit]");
    submitButton.disabled = true;
    status.textContent = "Sending…";
    try {
      await sendToFormService(form, site.contactFormEndpoint);
      form.reset();
      toggleReplyFields(form);
      status.textContent = "Thanks! Your message was sent.";
    } catch {
      status.textContent = "That didn't go through. Please use the Email button above.";
    } finally {
      submitButton.disabled = false;
    }
  });
}
