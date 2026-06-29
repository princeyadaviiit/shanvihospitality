import React from 'react';
import { Card, CardHeader, CardBody, CardFooter } from './Card';
import { Button } from './Button';

/**
 * Card Component Examples
 * 
 * Demonstrates the usage of the Card component and its variants.
 * The Card component follows requirement 11.10 (8px border radius for cards)
 * and requirement 11.11 (consistent shadow styles).
 */

export function CardExamples() {
  return (
    <div className="p-8 space-y-8 bg-cream-white">
      {/* Example 1: Default Card with all slots */}
      <div>
        <h2 className="text-2xl font-playfair font-bold text-royal-navy mb-4">
          Default Card with All Slots
        </h2>
        <Card>
          <CardHeader>
            <h3 className="text-xl font-bold text-royal-navy">Card Header</h3>
          </CardHeader>
          <CardBody>
            <p className="text-gray-700">
              This is the card body. It can contain any content such as text, images, or other
              components. The card maintains consistent spacing throughout.
            </p>
          </CardBody>
          <CardFooter>
            <Button size="sm">Action</Button>
          </CardFooter>
        </Card>
      </div>

      {/* Example 2: Elevated Card */}
      <div>
        <h2 className="text-2xl font-playfair font-bold text-royal-navy mb-4">
          Elevated Card (with shadow)
        </h2>
        <Card variant="elevated">
          <CardHeader>
            <h3 className="text-xl font-bold text-royal-navy">Featured Package</h3>
          </CardHeader>
          <CardBody>
            <p className="text-gray-700 mb-4">
              Elevated cards have a shadow and a hover effect, making them ideal for interactive
              content like package cards or destination highlights.
            </p>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>6 Days / 5 Nights</li>
              <li>Includes accommodation and meals</li>
              <li>Guided tours included</li>
            </ul>
          </CardBody>
          <CardFooter className="flex justify-between items-center">
            <span className="text-deep-saffron font-bold text-lg">INR 30,000</span>
            <Button size="sm">Book Now</Button>
          </CardFooter>
        </Card>
      </div>

      {/* Example 3: Outline Card */}
      <div>
        <h2 className="text-2xl font-playfair font-bold text-royal-navy mb-4">
          Outline Card
        </h2>
        <Card variant="outline">
          <CardHeader>
            <h3 className="text-xl font-bold text-deep-saffron">Highlighted Content</h3>
          </CardHeader>
          <CardBody>
            <p className="text-gray-700">
              Outline cards are great for highlighting special offers or important information.
              They use the brand's primary color (Deep Saffron) for the border.
            </p>
          </CardBody>
        </Card>
      </div>

      {/* Example 4: Card without header */}
      <div>
        <h2 className="text-2xl font-playfair font-bold text-royal-navy mb-4">
          Card Without Header
        </h2>
        <Card variant="elevated">
          <CardBody>
            <h3 className="text-xl font-bold text-royal-navy mb-2">Simple Card</h3>
            <p className="text-gray-700">
              Cards are flexible and can be used without headers or footers as needed.
            </p>
          </CardBody>
          <CardFooter>
            <Button variant="outline" size="sm">
              Learn More
            </Button>
          </CardFooter>
        </Card>
      </div>

      {/* Example 5: Grid of cards */}
      <div>
        <h2 className="text-2xl font-playfair font-bold text-royal-navy mb-4">
          Grid of Cards (Typical Package Display)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} variant="elevated">
              <CardBody>
                <div className="h-32 bg-gray-200 rounded mb-4 flex items-center justify-center">
                  <span className="text-gray-500">Package Image</span>
                </div>
                <h3 className="text-lg font-bold text-royal-navy mb-2">Package {i}</h3>
                <p className="text-gray-600 text-sm mb-4">
                  5 Days / 4 Nights • Wildlife & Nature
                </p>
              </CardBody>
              <CardFooter>
                <Button size="sm" className="w-full">
                  View Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {/* Example 6: Custom styling */}
      <div>
        <h2 className="text-2xl font-playfair font-bold text-royal-navy mb-4">
          Custom Styled Card
        </h2>
        <Card variant="elevated" className="border-l-4 border-l-emerald-green">
          <CardHeader className="bg-emerald-green/10">
            <h3 className="text-xl font-bold text-emerald-green">Success Message</h3>
          </CardHeader>
          <CardBody>
            <p className="text-gray-700">
              Cards can be customized with additional classes while maintaining the base styling
              and consistent border radius.
            </p>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
