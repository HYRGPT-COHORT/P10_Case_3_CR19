import React, { useState } from 'react'

function ProfilePicker({ onSelect }) {
  // Generate random number
  const getRandomImageNumber = () => Math.floor(Math.random() * 1000) + 1
  const [currentImage, setCurrentImage] = useState(getRandomImageNumber())

  const handleShuffle = () => {
    setCurrentImage(getRandomImageNumber())
  }

  const handleSelect = () => {
    // const imageUrl = `https://robohash.org/${currentImage}@xyz.com?set=set4`
    const imageUrl = `https://api.dicebear.com/9.x/notionists/svg?seed=${currentImage}&backgroundColor=transparent`  // New dicebear URL
    onSelect(imageUrl)
  }

  return (
    <div 
      className="card border-0 shadow-sm p-4 mb-0"
      style={{ backgroundColor: "#ffffff", borderRadius: "20px" }}
    >
      {/* Preview */}
      <div className="text-center mb-3">
        <img
          src={`https://api.dicebear.com/9.x/notionists/svg?seed=${currentImage}&backgroundColor=transparent`}  //  Shows dicebear
          // src={`https://robohash.org/${currentImage}@xyz.com`}  //  Shows robohash
          // src={`https://i.pravatar.cc/200?img=${currentImage}`} // Shows pravatar
          alt="Profile Preview"
          className="rounded-circle border border-3"
          style={{
            width: '150px',
            height: '150px',
            objectFit: 'cover',
            backgroundColor: "#ffffff",
            borderColor: "#547792"
          }}
        />
        <p className="text-muted mt-3 mb-0" style={{ fontSize: '0.9rem' }}>
          Shuffle until you find an avatar you like.
        </p>
      </div>

      {/* Buttons */}
      <div className="d-flex gap-2 justify-content-center">
        <button
          type="button"
          onClick={handleShuffle}
          className="btn btn-outline-primary px-3"
          style={{
            borderColor: "#547792",
            color: "#547792"
          }}
        >
          Change Avatar
        </button>

        <button
          type="button"
          onClick={handleSelect}
          className="btn px-3 text-white"
          style={{
            backgroundColor: "#1A3263",
            border: "none"
          }}
        >
          Use This
        </button>
      </div>
    </div>
  )
}

export default ProfilePicker