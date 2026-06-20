import { createFileRoute } from '@tanstack/react-router'
import { LegalPageLayout } from '@/components/layout/LegalPageLayout'

export const Route = createFileRoute('/terms')({
  component: TermsOfService,
})

function TermsOfService() {
  return (
    <LegalPageLayout title="Terms of Service" lastUpdated="October 25, 2023">
      <h2>Our Services</h2>
      <p>
        VibeHaus provides custom decor products, aesthetic wall art, personalized desk setups, and comprehensive room makeover solutions. By browsing our catalog and placing an order via WhatsApp, you agree to these terms.
      </p>

      <h2>Customization and Handmade Variations</h2>
      <p>
        Because VibeHaus specializes in unique, made-to-order, and handmade decor:
      </p>
      <ul>
        <li>Product colors, textures, and materials may slightly vary from the digital images.</li>
        <li>Images displayed on our website are primarily for inspiration and showcase purposes. Your custom piece will be uniquely yours.</li>
        <li>Customers are solely responsible for providing accurate customization requirements (dimensions, colors, text) during the WhatsApp consultation.</li>
      </ul>

      <h2>Order Confirmation & Delivery</h2>
      <p>
        An order is not considered binding until we have confirmed the details and received approval (and any required deposit) through WhatsApp.
      </p>
      <ul>
        <li><strong>Timelines:</strong> Delivery and production timelines vary significantly depending on the complexity of your custom decor. We will provide an estimated timeline during your consultation.</li>
      </ul>

      <h2>Content Guidelines</h2>
      <p>
        We love bringing your creative visions to life. However, VibeHaus reserves the right to reject any customization requests that include offensive, illegal, hateful, or inappropriate content.
      </p>
    </LegalPageLayout>
  )
}
