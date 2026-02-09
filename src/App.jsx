import Card from "./components/Card";
const App = () => {
  const jobOpenings = [
    {
      brandLogo:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Google_Favicon_2025.svg/250px-Google_Favicon_2025.svg.png",
      companyName: "Google",
      datePosted: "5 days ago",
      post: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: 45,
      location: "Bangalore, India",
    },
    {
      brandLogo:
        "https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png",
      companyName: "Meta",
      datePosted: "2 weeks ago",
      post: "React Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: 50,
      location: "Hyderabad, India",
    },
    {
      brandLogo:
        "https://thumbs.dreamstime.com/b/amazon-logo-white-background-montreal-canada-july-printed-paper-98221126.jpg",
      companyName: "Amazon",
      datePosted: "1 week ago",
      post: "Software Development Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: 42,
      location: "Chennai, India",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRqXPE1MHdsT-jRGBneeAk3eirviTimYnElA&s",
      companyName: "Apple",
      datePosted: "3 days ago",
      post: "UI Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: 65,
      location: "Bangalore, India",
    },
    {
      brandLogo:
        "https://static.vecteezy.com/system/resources/previews/017/396/804/non_2x/netflix-mobile-application-logo-free-png.png",
      companyName: "Netflix",
      datePosted: "10 days ago",
      post: "Frontend Platform Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: 70,
      location: "Remote, India",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDiQXGMUd-boRykgZmJXW-MG1JD2x8GHwIyw&s",
      companyName: "Microsoft",
      datePosted: "4 weeks ago",
      post: "Software Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: 48,
      location: "Hyderabad, India",
    },
    {
      brandLogo: "https://pngimg.com/d/tesla_logo_PNG12.png",
      companyName: "Tesla",
      datePosted: "6 days ago",
      post: "Frontend Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: 46,
      location: "Pune, India",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZm2fTBsmdLVyzkj_nOPMwr-c8WW2h5fhM-w&s",
      companyName: "Uber",
      datePosted: "2 months ago",
      post: "Web Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: 60,
      location: "Bangalore, India",
    },
    {
      brandLogo: "https://miro.medium.com/1*-_Oy1F9RhlYwtRGSyNEj9w.png",
      companyName: "Airbnb",
      datePosted: "3 weeks ago",
      post: "Frontend Developer",
      tag1: "Contract",
      tag2: "Mid Level",
      pay: 55,
      location: "Remote, India",
    },
    {
      brandLogo:
        "https://www.vhv.rs/dpng/d/453-4533338_oracle-logo-for-website-new-oracle-logo-png.png",
      companyName: "Oracle",
      datePosted: "10 weeks ago",
      post: "UI Software Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: 40,
      location: "Mumbai, India",
    },
  ];

  return (
    <div className="parent">
      {jobOpenings.map(function (elem, idx) {
        return (
          <div key={idx}>
            <Card
              brandLogo={elem.brandLogo}
              companyName={elem.companyName}
              datePosted={elem.datePosted}
              post={elem.post}
              tag1={elem.tag1}
              tag2={elem.tag2}
              pay={elem.pay}
              location={elem.location}
            />
          </div>
        );
      })}
    </div>
  );
};

export default App;
