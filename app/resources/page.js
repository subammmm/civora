import Link from 'next/link';
import { DeskScene } from '../components/PaperScenes';
import { pageOpenGraph } from '../../lib/open-graph';

const title = 'Resources — Guides for Nepali Students';
const description = 'Helpful guides for Nepali students: personal statements, recommendation letters, English tests (IELTS, TOEFL), and Nepal-specific application tips.';
export const metadata = { title, description, openGraph: pageOpenGraph(title, description) };

export default function ResourcesPage() {
  return (
    <main className="container page">
      <header className="masthead with-art">
        <div className="masthead-art"><DeskScene /></div>
        <h1>Guides</h1>
        <p className="lede">How to put an application together, written for applicants from Nepal.</p>
      </header>
      <div className="guide-body">
        <nav className="toc" aria-label="On this page">
          <a href="#personal-statement">Personal statement</a>
          <a href="#recommendation-letters">Recommendation letters</a>
          <a href="#english-tests">English tests</a>
          <a href="#nepal-tips">Papers from Nepal</a>
        </nav>
      <div className="prose">
          <section id="personal-statement">
            <h2>How to Write a Personal Statement</h2>
            <p>Your personal statement (also called a Statement of Purpose or Motivation Letter) is often the most important part of your application. Here&apos;s how to write one that stands out.</p>

            <h3>What Committees Look For</h3>
            <ul>
              <li><strong>Clear academic and career goals</strong> — What do you want to study and why?</li>
              <li><strong>Relevant experience</strong> — Work, research, or volunteer experience related to your field</li>
              <li><strong>Why this program</strong> — Show you&apos;ve researched the specific university/program</li>
              <li><strong>Leadership and community impact</strong> — How have you contributed to your community?</li>
              <li><strong>Plans to return</strong> — Many scholarships want to see how you&apos;ll use your education to help Nepal</li>
            </ul>

            <h3>Simple Structure</h3>
            <ol>
              <li><strong>Opening (1 paragraph)</strong> — Hook the reader with a specific story or experience that inspired your goals</li>
              <li><strong>Academic background (1-2 paragraphs)</strong> — Your education, relevant coursework, and achievements</li>
              <li><strong>Professional experience (1-2 paragraphs)</strong> — Work, internships, research, or community service</li>
              <li><strong>Why this program (1 paragraph)</strong> — Specific reasons this program fits your goals</li>
              <li><strong>Future plans (1 paragraph)</strong> — What you&apos;ll do after completing your degree</li>
            </ol>

            <h3>Common Mistakes to Avoid</h3>
            <ul>
              <li>Using generic statements that could apply to any program</li>
              <li>Writing your entire life story instead of focusing on relevant experiences</li>
              <li>Forgetting to explain why you need the scholarship specifically</li>
              <li>Not proofreading — ask a friend or teacher to review your draft</li>
            </ul>

            <div className="tip"><p><strong>Nepal-Specific Tip:</strong> Many committees know little about Nepal. Briefly explain relevant context — like the education system or challenges you&apos;ve faced — to help them understand your achievements.
              </p>
            </div>
          </section>
          <section id="recommendation-letters">
            <h2>Getting Strong Recommendation Letters</h2>
            <p>A good recommendation letter can make a huge difference. Here&apos;s how to get the best ones possible.</p>

            <h3>Who to Ask</h3>
            <ul>
              <li><strong>Professors who know you well</strong> — Someone who can speak to your specific abilities, not just grades</li>
              <li><strong>Work supervisors</strong> — Especially for scholarships that value professional experience</li>
              <li><strong>Community leaders</strong> — If the scholarship values community involvement</li>
              <li><strong>Avoid</strong> — Family members, politicians you don&apos;t know personally, or anyone who would write a generic letter</li>
            </ul>

            <h3>How to Approach Them</h3>
            <ol>
              <li>Ask <strong>at least 4-6 weeks</strong> before the deadline</li>
              <li>Meet in person if possible — explain the scholarship and why you&apos;re applying</li>
              <li>Give them your CV, personal statement draft, and the scholarship details</li>
              <li>Remind them of specific projects or achievements they can mention</li>
              <li>Send a polite reminder 1 week before the deadline</li>
              <li>Always send a thank-you note afterward, regardless of the result</li>
            </ol>

            <div className="tip"><p><strong>Nepal-Specific Tip:</strong> If your recommender is not comfortable writing in English, they can write in Nepali and you can get it officially translated. Some scholarships accept this.
              </p>
            </div>
          </section>
          <section id="english-tests">
            <h2>English Language Tests</h2>
            <p>Most international scholarships require proof of English proficiency. Here&apos;s what you need to know.</p>

            <h3>Test Comparison</h3>
            <div className="table-scroll" tabIndex={0} role="region" aria-label="Test comparison">
              <table>
                <thead>
                  <tr>
                    <th>Test</th>
                    <th>Format</th>
                    <th>Duration</th>
                    <th>Cost (approx.)</th>
                    <th>Score Range</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>IELTS Academic</strong></td>
                    <td>Computer (handwritten Writing at some centres)</td>
                    <td>2h 45min</td>
                    <td>About NPR 36,000</td>
                    <td>1.0 – 9.0</td>
                  </tr>
                  <tr>
                    <td><strong>TOEFL iBT</strong></td>
                    <td>Computer</td>
                    <td>About 1.5 hours; allow 2</td>
                    <td>About $205 USD</td>
                    <td>1 – 6 (a 0 – 120 score is also shown until January 2028)</td>
                  </tr>
                  <tr>
                    <td><strong>Duolingo English Test</strong></td>
                    <td>Online (at home)</td>
                    <td>~1 hour</td>
                    <td>$70 USD</td>
                    <td>10 – 160</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3>Typical Score Requirements</h3>
            <ul>
              <li><strong>Most scholarships:</strong> IELTS 6.5 overall (no band below 6.0) or TOEFL 80+ (band 4 on the new scale)</li>
              <li><strong>Top universities:</strong> IELTS 7.0+ or TOEFL 100+ (band 5 on the new scale)</li>
              <li><strong>Duolingo:</strong> 110+ (accepted by a growing number of universities)</li>
            </ul>

            <h3>Free Preparation Resources</h3>
            <ul>
              <li><a href="https://www.ielts.org/take-a-test/preparation-resources/sample-test-questions" target="_blank" rel="noopener noreferrer"><strong>IELTS Sample Tests</strong></a> — Free official practice materials</li>
              <li><a href="https://www.ets.org/toefl/test-takers/ibt/prepare.html" target="_blank" rel="noopener noreferrer"><strong>TOEFL Free Practice</strong></a> — Official ETS practice tests</li>
              <li><a href="https://englishtest.duolingo.com/applicants" target="_blank" rel="noopener noreferrer"><strong>Duolingo Practice</strong></a> — Free practice test available</li>
            </ul>

            <div className="tip"><p><strong>Test Centers in Nepal:</strong> The British Council and IDP run IELTS on computer in Kathmandu and several other cities. TOEFL centers operate in Kathmandu. Fees change, so check the official sites before you book. Prices here were checked in December 2026.
              </p>
            </div>
          </section>
          <section id="nepal-tips">
            <h2>Nepal-Specific Application Tips</h2>
            <p>Important things Nepali students should know when applying for international scholarships.</p>

            <h3>Document Preparation</h3>
            <ul>
              <li><strong>Transcripts:</strong> Get official transcripts from your university/college. Most require them in English. If your institution issues Nepali transcripts, get them officially translated.</li>
              <li><strong>Equivalency Letters:</strong> Some countries require verification of your degree level. Contact the university you&apos;re applying to for specific requirements.</li>
              <li><strong>Recommendation Letters:</strong> Get them on official letterhead with stamps. International committees expect formal formatting.</li>
              <li><strong>Financial Documents:</strong> Bank statements, sponsor letters, and property documents may need to be notarized.</li>
            </ul>

            <h3>Attestation Process</h3>
            <ol>
              <li>Get the certificate and transcript from your board or university, and have them verified there</li>
              <li>Then by the certification branch of the Ministry of Education and Sports at Sanothimi, Bhaktapur</li>
              <li>Then by the Department of Consular Services at Tripureshwor. Apply online at <a href="https://doc.nepalconsular.gov.np/other-documents" target="_blank" rel="noopener noreferrer">doc.nepalconsular.gov.np</a>, pay NPR 500 after approval, then take the originals to your appointment</li>
              <li>Some countries may require embassy attestation as well</li>
            </ol>

            <h3>No Objection Certificate (NOC)</h3>
            <p>To study abroad you also need a NOC from the Ministry of Education and Sports. Apply at <a href="https://noc.moest.gov.np" target="_blank" rel="noopener noreferrer">noc.moest.gov.np</a>, once for each level, subject and institution.</p>

            <h3>Common Financial Documentation</h3>
            <ul>
              <li>Bank statements (usually last 6 months)</li>
              <li>Sponsor&apos;s income certificate or salary slips</li>
              <li>Property valuation documents (if applicable)</li>
              <li>Tax clearance certificates</li>
            </ul>

            <div className="tip"><p><strong>Important:</strong> Start document preparation early — attestation involves several offices. Don&apos;t wait until the last minute.
              </p>
            </div>
          </section>
        <div className="actions"><Link href="/scholarships?deadline=open" className="btn">See what is open now</Link></div>
      </div>
      </div>
    </main>
  );
}
