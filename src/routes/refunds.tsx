import { createFileRoute } from '@tanstack/react-router'
import { LegalPageLayout } from '@/components/layout/LegalPageLayout'

export const Route = createFileRoute('/refunds')({
  component: RefundPolicy,
})

function RefundPolicy() {
  return (
    <LegalPageLayout title="Refund Policy" lastUpdated="October 25, 2023">
      <h2>Custom & Made-to-Order Products</h2>
      <p>
        Because VibeHaus creates highly personalized and made-to-order aesthetic decor, <strong>customized products cannot be refunded or returned once production has started.</strong> 
      </p>
      <p>
        We do not offer refunds for "change-of-mind" purchases on any custom-built items.
      </p>

      <h2>Order Cancellations</h2>
      <p>
        If you need to cancel your order, you must do so <strong>before production begins</strong>. Once materials have been cut, painted, or assembled based on your specific requirements, the order cannot be cancelled.
      </p>

      <h2>Damaged or Incorrect Items</h2>
      <p>
        We take extreme care in packaging your aesthetic pieces. However, if your item arrives damaged in transit, or if we made a mistake with your customization details:
      </p>
      <ul>
        <li>You must report the issue to us via WhatsApp within <strong>48 hours of delivery</strong>.</li>
        <li>Please include clear photos of the damaged item and the original packaging.</li>
      </ul>

      <h2>Resolution</h2>
      <p>
        For approved claims regarding damage or incorrect items, VibeHaus will offer one of the following resolutions:
      </p>
      <ul>
        <li>A free replacement of the damaged piece.</li>
        <li>A repair of the item (if feasible).</li>
        <li>Store credit for a future aesthetic upgrade.</li>
      </ul>

      <p>
        <em>Note: Minor variations in wood grain, paint texture, color, or handmade finishes are inherent to custom decor and are not considered defects warranting a refund.</em>
      </p>
    </LegalPageLayout>
  )
}
