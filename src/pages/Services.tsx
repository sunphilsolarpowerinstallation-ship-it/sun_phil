import { Home, Building2, Lightbulb, Battery, FileCheck, ArrowRight } from 'lucide-react';
import Section from '../components/Section';
import Card from '../components/Card';
import Button from '../components/Button';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  const services = [
    {
      icon: Home,
      title: 'Residential Solar Installation',
      description: 'Custom solar solutions for your home designed to maximize savings and energy independence.',
      features: [
        'Free site assessment and energy audit',
        'Custom system design based on your consumption',
        'Premium Tier 1 solar panels',
        'Professional installation in 3-5 days',
        '25-year panel warranty, 10-year workmanship warranty',
        'Monitoring system included'
      ],
      image: 'https://images.pexels.com/photos/159397/solar-panel-array-power-sun-electricity-159397.jpeg'
    },
    {
      icon: Building2,
      title: 'Commercial Solar Systems',
      description: 'Large-scale solar solutions for businesses looking to reduce operational costs and carbon footprint.',
      features: [
        'Comprehensive ROI analysis',
        'Scalable systems from 10kW to 500kW+',
        'Minimal disruption to business operations',
        'Tax incentives and depreciation benefits',
        'Fleet management and monitoring',
        'Maintenance packages available'
      ],
      image: 'https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg'
    },
    {
      icon: Lightbulb,
      title: 'Solar Roof Design & Layout',
      description: 'Expert design services to optimize your roof space for maximum solar energy production.',
      features: [
        ' 3D roof modeling and simulation',
        'Shade analysis and optimization',
        'Structural assessment',
        'Aesthetic design considerations',
        'Maximum efficiency layouts',
        'Compliance with building codes'
      ],
      image: 'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg'
    },
    {
      icon: Battery,
      title: 'Battery Backup & Hybrid Systems',
      description: 'Store excess solar energy for use during brownouts or at night with our battery solutions.',
      features: [
        'Lithium-ion battery storage systems',
        'Automatic backup during outages',
        'Hybrid grid-tied + off-grid capability',
        'Smart energy management',
        '10-year battery warranty',
        'Future-proof expandable systems'
      ],
      image: 'https://images.pexels.com/photos/371900/pexels-photo-371900.jpeg'
    },
    {
      icon: FileCheck,
      title: 'Net Metering Assistance',
      description: 'Full support with government paperwork and utility connections for net metering approval.',
      features: [
        'Application preparation and submission',
        'Coordination with local utility company',
        'Compliance documentation',
        'Inspection scheduling',
        'Meter installation coordination',
        'Follow-up until approval'
      ],
      image: 'https://images.pexels.com/photos/257700/pexels-photo-257700.jpeg'
    }
  ];

  const process = [
    {
      step: '1',
      title: 'Free Consultation',
      description: 'We assess your energy needs and site conditions'
    },
    {
      step: '2',
      title: 'Custom Design',
      description: 'Our engineers create an optimized solar system plan'
    },
    {
      step: '3',
      title: 'Approval & Permitting',
      description: 'We handle all paperwork and government requirements'
    },
    {
      step: '4',
      title: 'Professional Installation',
      description: 'Expert team completes setup in just 3-5 days'
    },
    {
      step: '5',
      title: 'Activation & Support',
      description: 'System goes live with ongoing monitoring and support'
    }
  ];

  return (
    <div className="pt-20">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Comprehensive solar energy solutions tailored to your needs
          </p>
        </div>
      </div>

      <Section background="white">
        <div className="space-y-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  isEven ? '' : 'lg:grid-flow-dense'
                }`}
              >
                <div className={isEven ? '' : 'lg:col-start-2'}>
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-full mb-6">
                    <Icon className="h-8 w-8 text-yellow-600" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">{service.title}</h2>
                  <p className="text-lg text-gray-600 mb-6">{service.description}</p>

                  <div className="space-y-3">
                    {service.features.map((feature, fIndex) => (
                      <div key={fIndex} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                          <span className="text-green-600 text-sm">✓</span>
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={isEven ? 'lg:col-start-2' : 'lg:col-start-1 lg:row-start-1'}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="rounded-lg shadow-xl w-full h-80 object-cover"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      <Section background="gray">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Installation Process
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Simple, transparent steps from consultation to activation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {process.map((item, index) => (
            <div key={index} className="relative">
              <Card className="text-center h-full">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-yellow-400 text-gray-900 rounded-full font-bold text-xl mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {item.description}
                </p>
              </Card>
              {index < process.length - 1 && (
                <div className="hidden md:block absolute top-1/4 -right-4 z-10">
                  <ArrowRight className="h-6 w-6 text-yellow-500" />
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section background="blue">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Let's discuss how solar energy can work for you
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => onNavigate('contact')}
            >
              Request a Free Quote
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => onNavigate('calculator')}
            >
              Calculate Your Savings
            </Button>
          </div>
        </div>
      </Section>
    </div>
  );
}
