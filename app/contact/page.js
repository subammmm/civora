import { LetterScene } from '../components/PaperScenes';
import FormspreeForm from '../components/FormspreeForm';
import { pageOpenGraph } from '../../lib/open-graph';

const title = 'Contact';
const description = 'Get in touch with Civora for questions, feedback, or scholarship contributions.';
export const metadata = { title, description, openGraph: pageOpenGraph(title, description) };

export default function ContactPage() {
  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID || 'xldpregr';

  return (
    <main className="container page">
      <header className="masthead with-art">
        <div className="masthead-art"><LetterScene /></div>
        <h1>Contact</h1>
        <p className="lede">Ask a question, correct a deadline, or suggest a scholarship. We usually reply within 48 hours.</p>
      </header>
      <FormspreeForm id="contact-form" className="form" formId={formspreeId} successMessage="Thank you, your message has been sent.">
        <input type="text" name="_gotcha" hidden tabIndex="-1" autoComplete="off" />
        <label>Name <input className="field" type="text" name="name" autoComplete="name" required /></label>
        <label>Email <input className="field" type="email" name="email" autoComplete="email" required /></label>
        <label>
          What is it about?
          <select className="field" name="subject">
            <option value="general">A question</option>
            <option value="scholarship">Suggest a scholarship</option>
            <option value="feedback">Feedback or a correction</option>
            <option value="partnership">Partnership</option>
            <option value="newsletter">Email list</option>
          </select>
        </label>
        <label>Message <textarea className="field" name="message" required rows="6" /></label>
        <button type="submit" className="btn">Send message</button>
      </FormspreeForm>
    </main>
  );
}
