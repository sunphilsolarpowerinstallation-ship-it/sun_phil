import { Target, Eye, CheckCircle, Award, Users, Wrench } from 'lucide-react';
import Section from '../components/Section';
import Card from '../components/Card';

export default function About() {
  const values = [
    {
      icon: CheckCircle,
      title: 'Quality First',
      description: 'We use only Tier 1 solar panels and components with proven track records'
    },
    {
      icon: Users,
      title: 'Customer Focus',
      description: 'Your satisfaction is our priority, from consultation to after-sales support'
    },
    {
      icon: Award,
      title: 'Expertise',
      description: 'Licensed electrical engineers with extensive solar installation experience'
    },
    {
      icon: Wrench,
      title: 'Reliability',
      description: 'Fast, professional installation with comprehensive warranties'
    }
  ];

  const whyChooseUs = [
    'Licensed and DOE-registered solar installer',
    'Over 500+ successful installations across the Philippines',
    'Premium Tier 1 solar panels with 25-year performance warranty',
    'In-house team of licensed electrical engineers',
    'Free site assessment and system design',
    'Complete net metering assistance',
    'Fast installation (3-5 days on average)',
    '24/7 customer support and maintenance services',
    'Flexible financing options available',
    'ISO 9001 certified quality management'
  ];

  return (
    <div className="pt-20">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Sunterra Solar Energy</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Leading the solar revolution in the Philippines with quality installations and trusted service
          </p>
        </div>
      </div>

      <Section background="white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Sunterra Solar Energy was founded with a clear mission: to make clean, affordable solar power accessible to every Filipino household and business. As electricity costs continue to rise and environmental concerns grow, we saw an opportunity to provide a real solution.
              </p>
              <p>
                Since our establishment, we've helped hundreds of homeowners and businesses across the Philippines reduce their electricity bills by up to 80% while contributing to a cleaner, more sustainable future. Our team of licensed electrical engineers brings decades of combined experience in solar energy systems.
              </p>
              <p>
                We believe that going solar shouldn't be complicated or stressful. That's why we handle everything from initial consultation and system design to installation, government approvals, and ongoing maintenance. Our commitment is to deliver quality results that exceed expectations.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg"
              alt="Solar installation team"
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>
      </Section>

      <Section background="gray">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Card className="text-center p-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-yellow-100 rounded-full mb-6">
              <Target className="h-10 w-10 text-yellow-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-700 leading-relaxed">
              To empower Filipino families and businesses with affordable, high-quality solar energy solutions that reduce costs, increase energy independence, and protect our environment for future generations.
            </p>
          </Card>

          <Card className="text-center p-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6">
              <Eye className="h-10 w-10 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-700 leading-relaxed">
              To become the most trusted solar energy provider in the Philippines, recognized for our commitment to quality, innovation, and customer satisfaction, while leading the transition to sustainable energy nationwide.
            </p>
          </Card>
        </div>
      </Section>

      <Section background="white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-full mb-4">
                  <Icon className="h-8 w-8 text-yellow-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section background="blue">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Us?</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We go above and beyond to ensure your solar journey is smooth and successful
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {whyChooseUs.map((item, index) => (
            <div key={index} className="flex items-start space-x-3">
              <CheckCircle className="h-6 w-6 text-yellow-500 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">{item}</span>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
