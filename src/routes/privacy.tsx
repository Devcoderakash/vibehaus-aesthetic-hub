import { createFileRoute } from '@tanstack/react-router'
import { LegalPageLayout } from '@/components/layout/LegalPageLayout'

export const Route = createFileRoute('/privacy')({
  component: PrivacyPolicy,
})

function PrivacyPolicy() {
  return (
    <LegalPageLayout title="Privacy Policy" lastUpdated="October 25, 2023">
      <h2>Information We Collect</h2>
      <p>
        At VibeHaus, we value your privacy. Because our business model operates primarily through WhatsApp for consultations and orders, we only collect the information necessary to serve you:
      </p>
      <ul>
        <li><strong>Contact Information:</strong> Customer name and phone number provided during WhatsApp inquiries.</li>
        <li><strong>Order Details:</strong> Specific dimensions, color preferences, style choices, and budget for your custom room or desk setup.</li>
        <li><strong>Reference Material:</strong> Product photos or room pictures shared by you for the purpose of customization.</li>
      </ul>

      <h2>How We Use Your Information</h2>
      <p>
        Your information is used strictly to deliver the best possible aesthetic experience. Specifically, we use your data for:
      </p>
      <ul>
        <li>Direct communication regarding your setup and order processing.</li>
        <li>Customizing your decor items and planning your room makeover.</li>
        <li>Providing ongoing customer support before and after delivery.</li>
      </ul>

      <h2>Data Sharing and Security</h2>
      <p>
        <strong>VibeHaus does not sell, rent, or share customer information with any third parties.</strong> Your data stays securely between you and the VibeHaus team.
      </p>
      <ul>
        <li><strong>No Payment Data Stored:</strong> We do not collect or store any payment card information on our website. All transactions are handled securely through our verified payment partners via WhatsApp links.</li>
        <li><strong>Private Images:</strong> Any personal photos or room images shared for customization purposes remain strictly private and will never be published without your explicit consent.</li>
      </ul>

      <h2>Your Rights</h2>
      <p>
        You have full control over your data. You can request the complete deletion of your chat history, order details, and personal information at any time. Simply message us on WhatsApp requesting data deletion, and we will process it immediately.
      </p>
    </LegalPageLayout>
  )
}
