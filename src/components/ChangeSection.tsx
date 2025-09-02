import { Button } from "@/components/ui/button";
import VideoPlayer from "@/components/VideoPlayer";
import ImageCard from "@/components/ImageCard";
import classroomImage from "@/assets/classroom-scene.jpg";

const ChangeSection = () => {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Left content */}
          <div className="text-background order-2 lg:order-1">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6 leading-tight">
              Who We Are
            </h2>
            <p className="text-base sm:text-lg mb-3 sm:mb-4 opacity-90">
              Future Wings Foundation is a Zimbabwean non-profit organisation working at the intersection of education access, student dignity, and community empowerment.
            </p>
            <p className="text-sm sm:text-base mb-6 sm:mb-8 opacity-80 leading-relaxed">
              We work in peri-urban public schools to deliver low-cost, high-impact interventions that help students thrive not just survive in school. We believe that dignity, not just resources, is the barrier no one is addressing.
            </p>
            <Button 
              variant="rounded"
              className="text-background w-full sm:w-auto"
            >
              MORE ABOUT US
            </Button>
          </div>

          {/* Right content - Video and Image */}
          <div className="relative order-1 lg:order-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {/* Video Player */}
              <VideoPlayer
                src="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4"
                poster={classroomImage}
                alt="Future Wings Foundation - Our Mission in Action"
                className=""
              />
              
              {/* Image Card */}
              <ImageCard
                src={classroomImage}
                alt="Students learning in Zimbabwe"
                title="Empowering Education"
                description="Supporting students across Zimbabwe with dignity-focused interventions"
                className=""
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChangeSection;