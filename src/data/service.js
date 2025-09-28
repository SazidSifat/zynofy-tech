import {
    Megaphone,
    Code,
    Brush,
    Search,
    Facebook,
    DollarSign,
} from "lucide-react";

export const services = [
    {
        title: "Digital Marketing",
        description:
            "Comprehensive online marketing strategies for maximum reach.",
        icon: <Megaphone size={40} className="transition-colors duration-300" />,
    },
    {
        title: "Web Development",
        description:
            "Full-stack development for fast, scalable, and secure web applications.",
        icon: <Code size={40} className="transition-colors duration-300" />,
    },
    {
        title: "Web Design",
        description:
            "Beautiful, responsive, and user-friendly designs that impress your visitors.",
        icon: <Brush size={40} className="transition-colors duration-300" />,
    },
    {
        title: "SEO Service",
        description: "Boost your search engine rankings and drive organic traffic.",
        icon: <Search size={40} className="transition-colors duration-300" />,
    },
    {
        title: "Facebook Marketing",
        description:
            "Targeted campaigns to grow your audience and increase engagement.",
        icon: <Facebook size={40} className="transition-colors duration-300" />,
    },
    {
        title: "Paid Ads",
        description:
            "Targeted campaigns to grow your audience and increase engagement.",
        icon: <DollarSign size={40} className="transition-colors duration-300" />,
    },
];