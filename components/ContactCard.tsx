interface ContactCardProps {
  phone?: string
  email?: string
  address?: string
}

export default function ContactCard({ phone, email, address }: ContactCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-gray-500">
        Contact
      </h3>
      <div className="mt-4 space-y-2 text-sm text-gray-700">
        {phone && <p>Phone: {phone}</p>}
        {email && <p>Email: {email}</p>}
        {address && <p>Address: {address}</p>}
      </div>
    </div>
  )
}