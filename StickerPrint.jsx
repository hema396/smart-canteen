import { QRCodeSVG } from 'qrcode.react';

const StickerPrint = ({ order }) => {
  if (!order) return null;
  const qrData = JSON.stringify({ orderId: order.orderId, id: order._id });

  return (
    <div className="print-sticker">
      {/* Header */}
      <div style={{ textAlign: 'center', borderBottom: '3px dashed #000', paddingBottom: '10px', marginBottom: '10px' }}>
        <div style={{ fontSize: '20px' }}>🍽️</div>
        <h2 style={{ margin: '2px 0', fontSize: '22px', fontWeight: 900, letterSpacing: 2 }}>SMART CANTEEN</h2>
        <p style={{ margin: 0, fontSize: '11px' }}>Online Order Receipt</p>
      </div>

      {/* Order Info */}
      <div style={{ marginBottom: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 900, marginBottom: '6px' }}>
          <span>Order</span>
          <span>{order.orderId}</span>
        </div>
        <div style={{ fontSize: '12px', lineHeight: 1.8 }}>
          <div><strong>Customer:</strong> {order.userId?.name || 'N/A'}</div>
          <div><strong>ID:</strong> {order.userId?.idCardNumber || 'N/A'}</div>
          {order.department && <div><strong>Dept:</strong> {order.department} ({order.collegeType})</div>}
          <div><strong>Time:</strong> {new Date(order.createdAt).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' })}</div>
          <div><strong>Payment:</strong> <span style={{ fontWeight: 900 }}>✅ {order.paymentStatus}</span></div>
        </div>
      </div>

      {/* Items */}
      <div style={{ borderTop: '2px dashed #000', borderBottom: '2px dashed #000', padding: '8px 0', marginBottom: '10px' }}>
        <table style={{ width: '100%', fontSize: '13px', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #000' }}>
              <th style={{ textAlign: 'left', paddingBottom: '4px' }}>Qty</th>
              <th style={{ textAlign: 'left', paddingBottom: '4px' }}>Item</th>
              <th style={{ textAlign: 'right', paddingBottom: '4px' }}>₹</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map(item => (
              <tr key={item._id} style={{ paddingTop: '2px' }}>
                <td style={{ verticalAlign: 'top', paddingTop: '3px' }}>{item.quantity}×</td>
                <td style={{ paddingTop: '3px' }}>{item.name}</td>
                <td style={{ textAlign: 'right', paddingTop: '3px' }}>₹{item.price * item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Total */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px', fontWeight: 900, marginBottom: '10px' }}>
        <span>TOTAL</span>
        <span>₹{order.totalAmount}</span>
      </div>

      {/* QR Code */}
      <div style={{ textAlign: 'center', marginTop: '8px' }}>
        <div style={{ display: 'inline-block', padding: '6px', border: '2px dashed #000', borderRadius: '4px' }}>
          <QRCodeSVG value={qrData} size={80} level="M" />
        </div>
        <p style={{ fontSize: '10px', margin: '4px 0 0' }}>Scan to verify order</p>
      </div>

      <div style={{ textAlign: 'center', marginTop: '10px', borderTop: '1px dashed #000', paddingTop: '8px', fontSize: '11px' }}>
        Thank you! • Smart Canteen Online Ordering System
      </div>
    </div>
  );
};

export default StickerPrint;
