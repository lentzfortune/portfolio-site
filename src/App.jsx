import './App.css';
import { Navbar } from "./Narvbar";
import picture from "./assets/picture.jpg";
import { useEffect, useRef, useState } from "react";
import { sendMessage } from "./api.js";

export default function App() {
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);
  const successTimer = useRef(null);

  useEffect(() => () => clearTimeout(successTimer.current), []);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setIsSending(true);
    setStatus("");
    clearTimeout(successTimer.current);

    try {
      const result = await sendMessage(Object.fromEntries(formData));
      setStatus(result.message);
      form.reset();
      successTimer.current = setTimeout(() => setStatus(""), 3000);
    } catch (error) {
      setStatus(error.message);
    } finally {
      setIsSending(false);
    }
  }

  return (
    <>
      <Navbar />
      <main>
        <section id="bio">
          <div>
            <img src={picture} alt="picture of Lentz" id="lentz" />
          </div>

          <div id="about">
            <p>My name is Lentz Fortune. I graduated from Florida Gulf Coast University (FGCU) in 2026 with a degree in Software Engineering.</p>
            <p>
              Throughout my time at FGCU, I worked as a Help Desk Support Associate, where I assisted students,
              faculty, and staff with troubleshooting their devices, configuring Duo Mobile (a two-factor
              authentication system), and answering general technical questions. At the Help Desk, I gained
              experience with ticketing systems, Active Directory, SCCM, and Dell products while developing my
              troubleshooting, communication, and customer service skills.
            </p>
            <p>
              Currently, I am continuing my journey in IT as a Universal Agent at Everforth Apex Systems. My goal
              is to transition into a more technical position where I can apply the skills I've gained throughout
              my studies at FGCU. I'm comfortable working with JavaScript, SQL, PostgreSQL, RESTful APIs, and
              database driven applications. I recently got my AWS Cloud Practitioner Certification to demonstrate
              familiarity with the cloud.
            </p>
            <p>
              Outside of work, I enjoy developing personal projects and exploring new technologies to expand my
              technical skill set. I am particularly interested in opportunities within software engineering,
              cloud engineering, systems administration, and application support. If any of my skills align with
              your needs feel free to reach out at <a href="mailto:lentzfortune424@gmail.com">lentzfortune424@gmail.com</a>{" "}
              or fill out the form below.
            </p>
          </div>
        </section>

        <section id="methodSection">
          
          <div id="projects">
            <div className="projects">
              <h2>My Process</h2>
              <p>
                I believe great software starts with collaboration. We begin by discussing your goals
                and defining the key requirements. Next, I create a working prototype so 
                you can review the design and functionality beofre full development begins.
                After your feedback and approval, I build the final product and keep you informed every step of the way.
              </p>
              </div>
              </div>
              
            <div className='projects'>
                <h2>Technologies I Work With</h2>
                
            <div className='skills'> 

              
              
              <div>
                    
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg" />
                    <p>Vite</p>
              </div>

              <div>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" />
                    <p>PostgeSQL</p>
              </div>

              <div>
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" />
                  <p>React</p>
              </div>

              <div> 
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" />
                  <p>Visual Studio Code</p>
              </div>

              <div>
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" />
                <p>Node.js</p>
              </div>

              <div>
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" />
                <p>Express.js</p>
              </div>

            </div>
            
            </div>
            
          
                
              
            

            
          
        </section>

        <section id="contactMe">
          
          <div id="contactMeBox">
           
            <p>
              <h2>Contact</h2>
              I'm interested in discussing entry-level software engineering,
              IT support, or freelance opportunities? I'd love to hear from you.
            </p>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                id="firstName"
                name="firstName"
                placeholder="First Name"
                required
              />

              <input
                type="text"
                id="lastName"
                name="lastName"
                placeholder="Last Name"
                required
              />

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Email Address"
                required
              />

              <textarea
                id="inquiry"
                name="message"
                placeholder="Tell me about your project or opportunity..."
                rows="5"
                required
              ></textarea>

              <button type="submit" disabled={isSending}>
                {isSending ? "Sending..." : "Send Message"}
              </button>
              {status && <p role="status">{status}</p>}
            </form>
          </div>
        </section>
      </main>
    </>
  );
}
