/**
 * Button Component Usage Examples
 *
 * This file demonstrates all the variants and configurations of the Button component.
 * Use these examples as a reference when implementing buttons throughout the application.
 */

import { Button } from './Button';

export function ButtonExamples() {
  return (
    <div className="p-8 space-y-8 bg-cream-white">
      {/* Variants Section */}
      <section>
        <h2 className="text-2xl font-playfair font-bold mb-4 text-royal-navy">Button Variants</h2>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary">Primary Button</Button>
          <Button variant="outline">Outline Button</Button>
          <Button variant="ghost">Ghost Button</Button>
        </div>
      </section>

      {/* Sizes Section */}
      <section>
        <h2 className="text-2xl font-playfair font-bold mb-4 text-royal-navy">Button Sizes</h2>
        <div className="flex flex-wrap items-center gap-4">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </section>

      {/* Disabled States */}
      <section>
        <h2 className="text-2xl font-playfair font-bold mb-4 text-royal-navy">Disabled State</h2>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary" disabled>
            Disabled Primary
          </Button>
          <Button variant="outline" disabled>
            Disabled Outline
          </Button>
          <Button variant="ghost" disabled>
            Disabled Ghost
          </Button>
        </div>
      </section>

      {/* Combined Examples */}
      <section>
        <h2 className="text-2xl font-playfair font-bold mb-4 text-royal-navy">Combined Variants</h2>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-4">
            <Button variant="primary" size="sm">
              Small Primary
            </Button>
            <Button variant="outline" size="sm">
              Small Outline
            </Button>
            <Button variant="ghost" size="sm">
              Small Ghost
            </Button>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary" size="lg">
              Large Primary
            </Button>
            <Button variant="outline" size="lg">
              Large Outline
            </Button>
            <Button variant="ghost" size="lg">
              Large Ghost
            </Button>
          </div>
        </div>
      </section>

      {/* Practical Use Cases */}
      <section>
        <h2 className="text-2xl font-playfair font-bold mb-4 text-royal-navy">
          Practical Use Cases
        </h2>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-royal-navy/70 mb-2">Navigation CTA (Primary)</p>
            <Button variant="primary" onClick={() => console.log('WhatsApp clicked')}>
              Contact on WhatsApp
            </Button>
          </div>
          <div>
            <p className="text-sm text-royal-navy/70 mb-2">Secondary Action (Outline)</p>
            <Button variant="outline">Learn More</Button>
          </div>
          <div>
            <p className="text-sm text-royal-navy/70 mb-2">Subtle Action (Ghost)</p>
            <Button variant="ghost">View Details</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
