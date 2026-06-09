import React from 'react'

const ProductCard = (props) => {
  return (
    // ข้อ 4: เปลี่ยนสีการ์ดสินค้า (ควบคุมสีผ่านคลาส .product-card ใน CSS วินเทจที่เราทำไว้)
    <div className='product-card' style={{ position: 'relative' }}>
      
      {/* ข้อ 7: เพิ่มข้อความ "สินค้าขายดี" */}
      {/* (ใช้เงื่อนไขเช็คว่าถ้าในข้อมูลส่ง props.isBestSeller มาเป็น true ให้แสดงป้ายนี้) */}
      {props.isBestSeller && (
        <div className='badge-bestseller' style={{ position: 'absolute', top: '10px', left: '10px' }}>
          🔥 สินค้าขายดี
        </div>
      )}

      {/* ข้อ 8: แสดงรูปภาพสินค้าตามที่ส่งมา */}
      <img src={props.image} alt={props.name} />

      <div className='product-content'>
        <h2>{props.name}</h2>
        <p>Categories : {props.category}</p>
        <p className='price'>ราคา: {props.price} บาท</p>

  
        <hr style={{ border: '0.5px solid #e6dfd3', margin: '12px 0' }} />

        <p style={{ fontSize: '14px', color: '#7d6e5d' }}>
          จำนวนคงเหลือ: {props.stock > 20 ? `${props.stock} ชิ้น` : '44'}
        </p>


        <div style={{ marginTop: '10px' }}>
          {props.stock > 0 ? (
            <span className='badge-ready'>✅ พร้อมขาย</span>
          ) : (
            <span className='badge-outofstock'>✅ สินค้าขายดี</span>
          )}
        </div>

      </div>
    </div>
  )
}

export default ProductCard