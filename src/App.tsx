import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import './App.css';

// Initialize Supabase client
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'YOUR_SUPABASE_URL';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

function App() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem('name') as HTMLInputElement)?.value;
    const email = (form.elements.namedItem('email') as HTMLInputElement)?.value;
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement)?.value;

    if (!name || !email || !message) {
      setSubmitStatus({ type: 'error', message: 'Please fill in all fields.' });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus({ type: '', message: '' });

    try {
      const { data, error } = await supabase
        .from('contact_messages')
        .insert([
          { 
            name: name, 
            email: email, 
            message: message,
            created_at: new Date().toISOString()
          }
        ]);

      if (error) throw error;

      setSubmitStatus({ 
        type: 'success', 
        message: `Thanks ${name}! Your message has been sent successfully. I'll respond to ${email} soon.` 
      });
      form.reset();
      
      setTimeout(() => {
        setSubmitStatus({ type: '', message: '' });
      }, 5000);
      
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus({ 
        type: 'error', 
        message: 'Failed to send message. Please try again later.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            HI I AM <span>Jowellskiee</span>
          </h1>
          <h3>
            A humble student @ Asian College — crafting digital experiences & learning every day
          </h3>
          <div className="btn-group">
             
            
            <a href="#projects" className="btn-primary">
              <i className="fas fa-arrow-down"></i> See My Work
            </a>
            
            <a href="#contact" className="btn-outline">
              <i className="fas fa-paper-plane"></i> Contact Me
            </a>
            <a href="#skills" className="btn-outline">
              <i className="fas fa-paper-plane"></i> My Skills
            </a>
           
          </div>
          <div className="profile-pulse">
            <div className="profile-img">
              <img src="src/assets/picture.png" alt="Profile" />
            </div>
          </div>
        </div>
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="about-unique">
        <div className="section-container">
          <h2 className="section-title">About Me</h2>
          <div className="about-grid">
            <div className="about-text">
              <p>
                Hi, I’m Jowellskie. I’m someone who’s always trying to learn, grow, and stay true to who I am. I believe in being honest with myself and others, even when it’s not the easiest path. I enjoy watching, eating, helping people, creating things, and I’m driven by curiosity and a desire to make a positive impact. I don’t have it all figured out, and that’s okay—I’m just focused on showing up, doing my best, and being kind along the way.
              </p>
              <p>
                Off the screen, I value teamwork like a captain trusts their squad. I push for continuous improvement, treat failure as a drill, and always show up with a champion's mindset. Great results don't come from luck — they come from practice, grit, and playing together.
              </p>
              <div className="personal-motto">
                <i className="fas fa-quote-left"></i> Build, iterate, inspire.
              </div>
            </div>
            <div className="highlight-stats">
              <div className="stat-card">
                <div className="stat-number">★</div>
                <div>NCIII holder</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">★</div>
                <div>Responsive Web Design Certification </div>
              </div>
              <div className="stat-card">
                <div className="stat-number">★</div>
                <div>Web Dev Certification</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">★</div>
                <div>Electrical Installation and Maintenance NCII Holder</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="skills-section">
        <div className="section-container">
          <h2 className="section-title">My Skills</h2>
          <div className="skills-grid">
            <div className="skill-card">
              <div className="skill-icon"><i className="fab fa-html5"></i></div>
              <h3>HTML5</h3>
              <p>Semantic markup, accessibility, and responsive structure.</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon"><i className="fab fa-css3-alt"></i></div>
              <h3>MY SQL</h3>
              <p>Database management, storing data, and handling queries for web applications.</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon"><i className="fab fa-js"></i></div>
              <h3>JavaScript</h3>
              <p>ES6+, DOM manipulation, Fetch API, and async patterns.</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon"><i className="fab fa-react"></i></div>
              <h3>React</h3>
              <p>Components, state management, hooks, and routing basics.</p>
            </div>
            
            
          </div>
        </div>
      </section>


      {/* PROJECTS SECTION */}
      <section id="projects" className="projects-section">
        <div className="section-container">
          <h2 className="section-title">Featured Projects</h2>
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-icon"><i className="fas fa-shield-alt"></i></div>
              <h3>Campus Visitor Tracking System</h3>
              <p>
                Secure check-in/out system with real-time dashboard, QR scanning, and automated notifications
                for campus safety.
              </p>
            </div>
            <div className="project-card">
              <div className="project-icon"><i className="fas fa-laptop-code"></i></div>
              <h3>Electrical Wiring Simulator</h3>
              <p>
                Interactive educational tool for basic electrical wiring concepts — includes circuit diagrams,
                safety guidelines, and virtual wiring exercises.
              </p>
            </div>
            <div className="project-card">
              <div className="project-icon"><i className="fas fa-chart-line"></i></div>
              <h3>Created a Website about Valencia Negros Oriental</h3>
              <p>
                A tourism and information website showcasing Valencia's natural wonders — waterfalls, mountains,
                local culture, and eco-tourism spots in Negros Oriental.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION - FIXED INSTAGRAM ICON */}
      <section id="contact" className="contact-section">
        <div className="section-container">
          <h2 className="section-title">Let's Connect</h2>
          <div className="contact-wrapper">
            <div className="contact-info">
              <div className="contact-card">
                <img src="https://img.icons8.com/color/48/000000/gmail--v1.png" alt="Email" style={{ width: '50px', height: '50px' }} />
                <h4>Email</h4>
                <p>Jtpepito.student@asiancollege.edu.ph</p>
              </div>
              <div className="contact-card">
                <img src="https://img.icons8.com/color/48/000000/facebook-new.png" alt="Facebook" style={{ width: '50px', height: '50px' }} />
                <h4>Facebook</h4>
                <p>Joel Tatoy Pepito</p>
              </div>
              <div className="contact-card">
               <img src="https://img.icons8.com/color/48/000000/instagram-new.png" alt="Instagram" style={{ width: '50px', height: '50px' }} />
                <h4>Instagram</h4>
                <p>Joel_tatz</p>
              </div>
            </div>
            <div className="contact-form">
              <form onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Your name" required disabled={isSubmitting} />
                <input type="email" name="email" placeholder="Your email" required disabled={isSubmitting} />
                <textarea name="message" rows={3} placeholder="Your message..." required disabled={isSubmitting}></textarea>
                
                {submitStatus.message && (
                  <div className={`status-message ${submitStatus.type}`}>
                    {submitStatus.message}
                  </div>
                )}
                
                <button type="submit" className="btn-primary" disabled={isSubmitting}>
                  <i className="fas fa-paper-plane"></i> 
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
                <p className="form-note">
                  <i className="fas fa-database"></i> Your message will be stored securely
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <p>
          © 2026 Jowellskiee — Designed with <i className="fas fa-heart" style={{ color: '#2415fa' }}></i> from Asian College
        </p>
      </footer>
    </>
  );
}

export default App;