import { Zap, TrendingDown, Leaf, Shield, Award, Users } from 'lucide-react';
import Button from '../components/Button';
import Section from '../components/Section';
import Card from '../components/Card';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const benefits = [
    {
      icon: TrendingDown,
      title: 'Lower Your Bills',
      description: 'Save up to 80% on monthly electricity costs with solar power'
    },
    {
      icon: Leaf,
      title: 'Go Green',
      description: 'Reduce your carbon footprint and help protect the environment'
    },
    {
      icon: Zap,
      title: 'Energy Independence',
      description: 'Generate your own power and reduce reliance on the grid'
    },
    {
      icon: Shield,
      title: 'Long-Term Investment',
      description: '25-year warranty and ROI typically within 5-7 years'
    }
  ];

  const features = [
    {
      icon: Award,
      title: 'Licensed Engineers',
      description: 'Certified professionals with years of solar expertise'
    },
    {
      icon: Shield,
      title: 'Premium Equipment',
      description: 'Tier 1 solar panels with industry-leading warranties'
    },
    {
      icon: Users,
      title: 'Fast Installation',
      description: 'Complete setup in as little as 3-5 days'
    },
    {
      icon: Zap,
      title: 'Net Metering Support',
      description: 'Full assistance with utility connection and approvals'
    }
  ];

  const testimonials = [
    {
      name: 'Maria Santos',
      location: 'Quezon City',
      text: 'Our electricity bill dropped from ₱8,000 to just ₱1,500! Sunterra made the process so easy.',
      rating: 5
    },
    {
      name: 'Carlos Reyes',
      location: 'Makati',
      text: 'Professional team, quality installation. Already seeing great savings after 3 months.',
      rating: 5
    },
    {
      name: 'Ana Lim',
      location: 'Cebu City',
      text: 'Highly recommend! The solar calculator helped us understand our savings before committing.',
      rating: 5
    }
  ];

  return (
    <div>
      <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white pt-32 pb-20 md:pt-40 md:pb-32">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg')] bg-cover bg-center mix-blend-overlay"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Power Your Future with <br />
            <span className="text-yellow-400">Sunterra Solar Energy</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-gray-200 max-w-3xl mx-auto">
            Save up to 80% on electricity bills with professional solar installation in the Philippines
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => onNavigate('contact')}
            >
              Get a Free Quote
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => onNavigate('calculator')}
            >
              Calculate Your Savings
            </Button>
          </div>
        </div>
      </div>

      <Section background="white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Solar Energy?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of Filipino homeowners and businesses making the switch to clean, affordable solar power
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card key={index} hover className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-full mb-4">
                  <Icon className="h-8 w-8 text-yellow-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">
                  {benefit.description}
                </p>
              </Card>
            );
          })}
        </div>
      </Section>

      <Section background="gray">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose Sunterra?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We deliver quality solar solutions with unmatched expertise and customer service
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <Icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section background="white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real results from real people across the Philippines
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index}>
              <div className="flex mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
              <div>
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.location}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section background="blue">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Start Saving?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Get a free quote and see how much you can save with solar energy
          </p>
          <Button
            size="lg"
            onClick={() => onNavigate('contact')}
          >
            Request Your Free Quote Now
          </Button>
        </div>
      </Section>
    </div>
  );
}
