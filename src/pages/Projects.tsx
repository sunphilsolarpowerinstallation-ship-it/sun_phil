import { MapPin, Zap, TrendingDown, Calendar } from 'lucide-react';
import Section from '../components/Section';
import Card from '../components/Card';

export default function Projects() {
  const projects = [
    {
      title: 'Residential Installation - Quezon City',
      location: 'Quezon City, Metro Manila',
      type: 'Residential',
      systemSize: '5.5 kW',
      panels: '12 panels x 460W',
      savings: '₱6,500/month',
      roi: '6.2 years',
      installDate: 'September 2024',
      image: 'https://images.pexels.com/photos/159397/solar-panel-array-power-sun-electricity-159397.jpeg',
      description: 'Complete rooftop solar installation for a family home. System offsets 85% of electricity consumption.'
    },
    {
      title: 'Commercial Building - Makati CBD',
      location: 'Makati City, Metro Manila',
      type: 'Commercial',
      systemSize: '50 kW',
      panels: '108 panels x 465W',
      savings: '₱62,000/month',
      roi: '5.8 years',
      installDate: 'August 2024',
      image: 'https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg',
      description: 'Large-scale commercial installation for an office building, dramatically reducing operational costs.'
    },
    {
      title: 'Residential Villa - Laguna',
      location: 'Santa Rosa, Laguna',
      type: 'Residential',
      systemSize: '8.2 kW',
      panels: '18 panels x 455W',
      savings: '₱9,800/month',
      roi: '5.5 years',
      installDate: 'July 2024',
      image: 'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg',
      description: 'Premium solar installation with battery backup system for a luxury home with pool and high consumption.'
    },
    {
      title: 'Small Business - Pasig City',
      location: 'Pasig City, Metro Manila',
      type: 'Commercial',
      systemSize: '12 kW',
      panels: '26 panels x 460W',
      savings: '₱14,500/month',
      roi: '6.0 years',
      installDate: 'June 2024',
      image: 'https://images.pexels.com/photos/371900/pexels-photo-371900.jpeg',
      description: 'Restaurant and café solar installation reducing daytime electricity costs by 90%.'
    },
    {
      title: 'Residential Home - Cavite',
      location: 'Dasmariñas, Cavite',
      type: 'Residential',
      systemSize: '6.0 kW',
      panels: '13 panels x 460W',
      savings: '₱7,200/month',
      roi: '6.5 years',
      installDate: 'May 2024',
      image: 'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg',
      description: 'Modern home with net metering setup, selling excess power back to the grid.'
    },
    {
      title: 'Warehouse Facility - Bulacan',
      location: 'Meycauayan, Bulacan',
      type: 'Commercial',
      systemSize: '75 kW',
      panels: '162 panels x 465W',
      savings: '₱88,000/month',
      roi: '5.2 years',
      installDate: 'April 2024',
      image: 'https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg',
      description: 'Industrial warehouse solar solution maximizing the large roof space for optimal energy production.'
    }
  ];

  const stats = [
    { label: 'Projects Completed', value: '500+' },
    { label: 'Total Capacity Installed', value: '12 MW' },
    { label: 'CO₂ Emissions Prevented', value: '15,000 tons/year' },
    { label: 'Client Satisfaction', value: '98%' }
  ];

  return (
    <div className="pt-20">
      <div className="bg-gradient-to-r from-green-600 to-green-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Projects</h1>
          <p className="text-xl text-green-100 max-w-3xl mx-auto">
            Real installations, real results from satisfied clients across the Philippines
          </p>
        </div>
      </div>

      <Section background="white">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-yellow-600 mb-2">{stat.value}</p>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Installations
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Browse our portfolio of successful solar projects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} hover className="overflow-hidden p-0">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                  {project.type}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>

                <div className="flex items-center text-gray-600 mb-4">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="text-sm">{project.location}</span>
                </div>

                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="space-y-2 border-t pt-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center text-gray-600">
                      <Zap className="h-4 w-4 mr-1 text-yellow-500" />
                      System Size
                    </span>
                    <span className="font-semibold text-gray-900">{project.systemSize}</span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center text-gray-600">
                      <TrendingDown className="h-4 w-4 mr-1 text-green-500" />
                      Monthly Savings
                    </span>
                    <span className="font-semibold text-gray-900">{project.savings}</span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center text-gray-600">
                      <Calendar className="h-4 w-4 mr-1 text-blue-500" />
                      Payback Period
                    </span>
                    <span className="font-semibold text-gray-900">{project.roi}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t">
                  <p className="text-xs text-gray-500">
                    <span className="font-medium">Installation:</span> {project.installDate}
                  </p>
                  <p className="text-xs text-gray-500">
                    <span className="font-medium">Configuration:</span> {project.panels}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section background="gray">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Your Project Could Be Next
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join hundreds of satisfied customers who have made the switch to clean, affordable solar energy. Let's start planning your solar installation today.
          </p>
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-3xl font-bold text-yellow-600 mb-2">3-5 Days</p>
                <p className="text-gray-600">Average Installation Time</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-yellow-600 mb-2">25 Years</p>
                <p className="text-gray-600">Panel Warranty</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-yellow-600 mb-2">24/7</p>
                <p className="text-gray-600">Customer Support</p>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
