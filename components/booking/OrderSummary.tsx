interface BookingDetails {
  propertyName: string;
  price: number;
  bookingFee: number;
  totalNights: number;
  startDate: string;
}

interface OrderSummaryProps {
  bookingDetails: BookingDetails;
}

export default function OrderSummary({ bookingDetails }: OrderSummaryProps) {
  const { propertyName, price, bookingFee, totalNights, startDate } = bookingDetails;

  return (
    <div className="bg-white p-6 shadow-md rounded-lg">
      <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

      <p>Property: {propertyName}</p>
      <p>Price per Night: KES {price}</p>
      <p>Total Nights: {totalNights}</p>
      <p>Booking Fee: KES {bookingFee}</p>
      <p>Check-in Date: {startDate}</p>

      <hr className="my-4" />
      <p className="font-bold text-lg">
        Total: KES {price * totalNights + bookingFee}
      </p>
    </div>
  );
}

