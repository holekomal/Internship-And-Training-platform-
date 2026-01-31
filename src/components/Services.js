import "./Services.css";
import { ServiceCard } from "./ServicesCard";
import ComprehensiveSkillEnhancementImage from "../Images/Skillimg.jpg";
import IndustryReadyProjectandInternshipsImage from "../Images/internshipsimg.jpg";
import HighJobPlacementRateImage from "../Images/rateimg.png";
import EmployerStatisfactionandFeedbackImage from "../Images/feedbackimg.png";
import RobustAlumniNetworkDevelopmentImage from "../Images/network.png";
import AdvancedTechnicalProficiencyImage from "../Images/proficiency.jpg";

export const Services = () => {
  const serviceInfoRow1 = [
    {
      header: "Comprehensive Skill Enhancement",
      image: ComprehensiveSkillEnhancementImage, // Example image URL
    },
    {
      header: "Industry Ready Project and Internships",
      image: IndustryReadyProjectandInternshipsImage, // Example image URL
    },
    {
      header: "High Job Placement Rate",
      image: HighJobPlacementRateImage, // Example image URL
    },
  ];
  const serviceInfoRow2 = [
    {
      header: "Employer Statisfaction and Feedback",
      image: EmployerStatisfactionandFeedbackImage, // Example image URL
    },
    {
      header: "Robust Alumni Network Development",
      image: RobustAlumniNetworkDevelopmentImage, // Example image URL
    },
    {
      header: "Advanced Technical Proficiency",
      image: AdvancedTechnicalProficiencyImage, // Example image URL
    },
  ];

  return (
    <div className="container4">
      <section className="service" id="services">
        <h1>Checkout Our Services</h1>
        <div className="row2">
          {serviceInfoRow1.map((element, index) => (
            <ServiceCard key={index} header={element.header} image={element.image} />
          ))}
        </div>
        <div className="row1">
          {serviceInfoRow2.map((element, index) => (
            <ServiceCard key={index} header={element.header} image={element.image} />
          ))}
        </div>
        <div className="more-services">
          <button className="btn-more">More Services</button>
        </div>
      </section>
    </div>
  );
};

export default Services;