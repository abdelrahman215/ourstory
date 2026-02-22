import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CoverPage } from "./components/CoverPage";
import { BookPage } from "./components/BookPage";
import { FinalPage } from "./components/FinalPage";
import { FloatingParticles } from "./components/FloatingParticles";
import { MusicToggle } from "./components/MusicToggle";
import { PageNavigation } from "./components/PageNavigation";
import { PhotoModal } from "./components/PhotoModal";

// Import the provided photos
import photo1 from "figma:asset/226bebc78e8ce3296258ec3ce71820c6385c101e.png";
import photo2 from "figma:asset/bc0c9e8a55107af1754b02562214fa59d1181cc8.png";
import photo3 from "figma:asset/4c4700928ae9931b25b64a0ce9230229505ce22e.png";
import photo4 from "figma:asset/947b9ec19ac1b38a69bb95f03a78710fe9eae697.png";
import photo5 from "figma:asset/d7c61f9aee48126cf02839647e49ae757c62a362.png";
import photo6 from "figma:asset/f7ae91bb9f8975306adecfb2abe0344afc587df0.png";
import photo7 from "figma:asset/5ceb0587b3b155f315def675b9eed1661620dc7c.png";
import photo8 from "figma:asset/266708e031f8021817d0cd5d64439a16d37d61a1.png";
import photo9 from "figma:asset/b9c3bdd53a6ba81b1f71f0d3d81babe7ba7c8dc1.png";

interface Photo {
  src: string;
  caption?: string;
  date?: string;
}

interface Chapter {
  title: string;
  photos: Photo[];
}

export default function App() {
  const [showCover, setShowCover] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Define chapters with your photos
  const chapters: Chapter[] = [
    {
      title: "How It Started",
      photos: [
        {
          src: photo1,
          caption: "The moment we knew",
          date: "Summer 2025",
        },
        {
          src: photo2,
          caption: "Making memories together",
          date: "Fall 2025",
        },
        {
          src: photo6,
          caption: "Locking our love forever",
          date: "December 2025",
        },
      ],
    },
    {
      title: "Our Best Days",
      photos: [
        {
          src: photo3,
          caption: "Perfect moments",
          date: "Winter 2025",
        },
        {
          src: photo4,
          caption: "Always by your side",
          date: "Spring 2025",
        },
        {
          src: photo7,
          caption: "Evening walks together",
          date: "January 2025",
        },
      ],
    },
    {
      title: "Silly Moments",
      photos: [
        {
          src: photo5,
          caption: "Making each other laugh",
          date: "Every day",
        },
        {
          src: photo8,
          caption: "Cozy nights by the fire",
          date: "Winter 2025",
        },
        {
          src: photo9,
          caption: "Sweet stolen kisses",
          date: "Spring 2025",
        },
      ],
    },
    {
      title: "Forever Together",
      photos: [
        {
          src: photo1,
          caption: "Building our future",
          date: "Today and always",
        },
        {
          src: photo6,
          caption: "Hand in hand",
          date: "To infinity",
        },
        {
          src: photo3,
          caption: "Our favorite memories",
          date: "Forever",
        },
      ],
    },
  ];

  const totalPages = chapters.length + 1; // chapters + final page

  const handleOpenBook = () => {
    setShowCover(false);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handlePhotoClick = (photo: Photo) => {
    setSelectedPhoto(photo);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Paper texture background */}
      <div
        className="fixed inset-0 bg-[#faf8f5]"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 50%, rgba(139, 111, 92, 0.03) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(240, 213, 201, 0.05) 0%, transparent 50%),
            repeating-linear-gradient(
              0deg,
              rgba(139, 111, 92, 0.02) 0px,
              rgba(139, 111, 92, 0.02) 1px,
              transparent 1px,
              transparent 3px
            ),
            repeating-linear-gradient(
              90deg,
              rgba(139, 111, 92, 0.02) 0px,
              rgba(139, 111, 92, 0.02) 1px,
              transparent 1px,
              transparent 3px
            )
          `,
        }}
      />

      {/* Floating Particles */}
      <FloatingParticles />

      {/* Music Toggle */}
      {!showCover && <MusicToggle />}

      {/* Cover Page */}
      <AnimatePresence>
        {showCover && <CoverPage onOpen={handleOpenBook} />}
      </AnimatePresence>

      {/* Book Pages */}
      {!showCover && (
        <>
          <AnimatePresence mode="wait">
            {currentPage < chapters.length ? (
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
              >
                <BookPage
                  chapter={chapters[currentPage].title}
                  photos={chapters[currentPage].photos}
                  onPhotoClick={handlePhotoClick}
                />
              </motion.div>
            ) : (
              <motion.div
                key="final"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
              >
                <FinalPage />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Page Navigation */}
          <PageNavigation
            currentPage={currentPage}
            totalPages={totalPages}
            onNext={handleNextPage}
            onPrev={handlePrevPage}
          />
        </>
      )}

      {/* Photo Modal */}
      <PhotoModal
        isOpen={showModal}
        onClose={handleCloseModal}
        photo={selectedPhoto}
      />
    </div>
  );
}