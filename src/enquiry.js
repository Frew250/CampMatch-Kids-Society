export const enquiryEmail = 'hello@campmatchkidssociety.ca'

export function enquiryForm() {
  return `
    <div class="enquiry">
      <div data-enquiry-fallback>
        <p>Email us your question or tell us how you’d like to help. Please leave out children’s details and family financial information.</p>
        <a href="mailto:${enquiryEmail}">${enquiryEmail}</a>
      </div>
      <form method="post" data-enquiry hidden aria-label="Contact Camp Match Kids Society">
        <fieldset>
          <label>
            What are you interested in?
            <select name="topic">
              <option value="general">General enquiry</option>
              <option value="camp">Offering camp spots</option>
              <option value="school">Connecting a school or PAC</option>
              <option value="sponsor">Sponsoring camp spots</option>
              <option value="updates">Getting campaign updates</option>
              <option value="membership">Society membership</option>
            </select>
          </label>
          <label data-enquiry-org hidden>
            <span></span>
            <input name="organization" type="text" autocomplete="organization" maxlength="120" disabled />
          </label>
          <label>
            Your email address
            <input type="email" name="email" required autocomplete="email" maxlength="254"
              pattern=".+@.+[.].+" title="Use a full email address like name@example.com" />
          </label>
          <div class="enquiry-message">
            <label for="enquiry-message">Question or message (optional)</label>
            <p class="enquiry-note" id="message-hint">Please leave out children’s details and family financial information. Up to 500 characters.</p>
            <textarea id="enquiry-message" name="message" rows="3" maxlength="500"
              aria-describedby="message-hint"></textarea>
          </div>
          <label class="enquiry-check">
            <input type="checkbox" name="consent" required />
            <span data-enquiry-consent></span>
          </label>
          <label class="enquiry-trap" aria-hidden="true">
            Leave blank
            <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" />
          </label>
          <p class="enquiry-note" data-enquiry-note>Send the draft in your email app to finish. If it doesn’t open, copy the details into an email.</p>
          <div class="enquiry-actions">
            <button type="submit" value="draft" class="enquiry-primary">Open email draft</button>
            <button type="submit" value="copy">Copy details</button>
          </div>
        </fieldset>
      </form>
      <p class="enquiry-status" role="status" tabindex="-1" data-enquiry-status></p>
      <label hidden data-enquiry-manual>
        Select and copy these details into an email
        <textarea readonly rows="8"></textarea>
      </label>
    </div>
  `
}
