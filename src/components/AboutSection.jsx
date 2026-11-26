import { Flame, Sprout, Waves } from 'lucide-react';
import './AboutSection.css';

const PILLARS = [
  {
    icon: Flame,
    title: 'Earthen Clay-Pot Slow Cooking',
    description:
      'Our curries are simmered in traditional Sri Lankan mati walanda clay pots over coconut-husk embers for deep, smoky aroma.',
  },
  {
    icon: Sprout,
    title: 'Single-Origin Ceylon Spices',
    description:
      'From Matale black pepper and Alba cinnamon to Jaffna roasted chili, every spice blend is ground fresh in-house each morning.',
  },
  {
    icon: Waves,
    title: 'Daily Lagoon & Coastal Catch',
    description:
      'We partner directly with Negombo and Beruwala day-boat fishers for live lagoon crabs, wild king prawns, and line-caught seer fish.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="container about-grid">
        <div className="about-image-wrap">
          <img
            src={`${import.meta.env.BASE_URL}images/about-dining.jpg`}
            alt="Ceylon Hearth warm dining atmosphere"
            className="about-image"
          />
          <div className="about-stat-badge">
            <strong>100%</strong>
            <span>Local Sri Lankan Produce</span>
          </div>
        </div>

        <div className="about-content">
          <span className="section-kicker">Our Heritage</span>
          <h2 className="section-title">
            Rooted in Sri Lankan <em>Hospitality</em>
          </h2>
          <p className="about-lead">
            Set inside a restored colonial bungalow in Cinnamon Gardens, Ceylon
            Hearth brings together heirloom family recipes and modern Colombo
            dining.
          </p>

          <div className="pillars-list">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="pillar-item">
                  <div className="pillar-icon">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
