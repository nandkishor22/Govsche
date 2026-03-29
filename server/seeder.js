const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Scheme = require('./models/Scheme');
const Admin = require('./models/Admin');
const bcrypt = require('bcrypt');

dotenv.config();

connectDB();

const schemes = [
    {
        title: 'PM Kisan Samman Nidhi',
        category: 'Farmers',
        description: 'Under the scheme an income support of 6000/- per year in three equal installments will be provided to all land holding farmer families.',
        eligibility: 'All landholding farmers families, subject to certain exclusion criteria',
        documents: ['Aadhar Card', 'Bank Account', 'Land Registration'],
        benefits: 'Rs. 6000 per year',
        howToApply: 'Register on the official PM-Kisan portal, provide bank account and Aadhaar details, and get verified by the local authorities.',
        officialLink: 'https://pmkisan.gov.in/'
    },
    {
        title: 'Sukanya Samriddhi Yojana (SSY)',
        category: 'Women',
        description: 'Small deposit scheme for the girl child launched as a part of the Beti Bachao Beti Padhao campaign.',
        eligibility: 'Girl child below 10 years of age',
        documents: ['Birth Certificate', 'Parents Aadhar', 'Address Proof'],
        benefits: 'High interest rate, Tax benefits under 80C',
        howToApply: 'Visit your nearest Post Office or authorized bank branch with the girl child\'s birth certificate and guardian documents.',
        officialLink: 'https://www.indiapost.gov.in/'
    },
    {
        title: 'Post Matric Scholarship',
        category: 'Students',
        description: 'Financial assistance to students studying at post matriculation or post-secondary stage to enable them to complete their education.',
        eligibility: 'Students from SC/ST/OBC categories with low family income',
        documents: ['Caste Certificate', 'Income Certificate', 'Previous Marksheet'],
        benefits: 'Tuition fee coverage and maintenance allowance',
        howToApply: 'Apply through the National Scholarship Portal (NSP) during the open session with required academic and income documents.',
        officialLink: 'https://scholarships.gov.in/'
    },
    {
        title: 'Stand Up India Scheme',
        category: 'Employment',
        description: 'Facilitates bank loans between 10 lakh and 1 crore to at least one SC/ST borrower and one woman per bank branch for setting up a greenfield enterprise.',
        eligibility: 'SC/ST and/or women entrepreneurs above 18 years of age.',
        documents: ['Identity Proof', 'Business Plan', 'Caste Certificate if applicable'],
        benefits: 'Bank loan from 10 lakh to 1 crore',
        howToApply: 'Registration can be done online through the Stand-Up India portal or by visiting any Commercial Bank branch.',
        officialLink: 'https://www.standupmitra.in/'
    },
    {
        title: 'Pradhan Mantri Awas Yojana (PMAY)',
        category: 'Housing',
        description: 'Aimed at providing affordable housing to the urban and rural poor.',
        eligibility: 'Families without a pucca house in their name anywhere in India.',
        documents: ['Aadhar Card', 'Income Proof', 'Affidavit stating no pucca house ownership'],
        benefits: 'Subsidy on home loan interest rate.',
        howToApply: 'Eligible citizens can apply through the PMAY portal or via Common Service Centres (CSCs) with valid Aadhaar.',
        officialLink: 'https://pmaymis.gov.in/'
    },
    {
        title: 'Ayushman Bharat (PM-JAY)',
        category: 'General',
        description: 'World\'s largest health insurance/ assurance scheme fully financed by the government.',
        eligibility: 'Families listed in SECC 2011 database',
        documents: ['Aadhar Card', 'Ration Card'],
        benefits: 'Health cover of Rs. 5 lakhs per family per year',
        howToApply: 'Check your name in the SECC list on the PM-JAY portal and visit any empanelled hospital with your golden card.',
        officialLink: 'https://pmjay.gov.in/'
    },
    {
        title: 'Atal Pension Yojana (APY)',
        category: 'Senior Citizen',
        description: 'Pension scheme for citizens in the unorganized sector.',
        eligibility: 'Citizens between 18 to 40 years of age',
        documents: ['Bank Account', 'Aadhar Card'],
        benefits: 'Fixed monthly pension from Rs. 1000 to Rs. 5000 after 60 years',
        howToApply: 'Contact your bank branch where you have a savings account to fill the APY registration form.',
        officialLink: 'https://npscra.nsdl.co.in/scheme-details.php'
    },
    {
        title: 'Pradhan Mantri Mudra Yojana (PMMY)',
        category: 'Employment',
        description: 'Provides loans up to 10 lakh to non-corporate, non-farm small/micro enterprises.',
        eligibility: 'Small business owners in manufacturing, trading and service sectors',
        documents: ['Voter ID', 'Address Proof', 'Business Plan'],
        benefits: 'Collateral-free loans categorized as Shishu, Kishore, and Tarun',
        howToApply: 'Apply through any Commercial Bank, RRB, or Small Finance Bank with a valid business proposal.',
        officialLink: 'https://www.mudra.org.in/'
    },
    {
        title: 'PM Garib Kalyan Anna Yojana',
        category: 'General',
        description: 'Food security welfare scheme to provide free food grains to the poor.',
        eligibility: 'Priority Households and Antyodaya Anna Yojana families',
        documents: ['Ration Card', 'Aadhar Card'],
        benefits: '5kg free food grains per month',
        howToApply: 'Beneficiaries are automatically detected via the PDS (Public Distribution System) using their Ration Card.',
        officialLink: 'https://dfpd.gov.in/'
    },
    {
        title: 'Ujjwala Yojana (PMUY)',
        category: 'Women',
        description: 'Provides LPG connections to BPL households.',
        eligibility: 'Adult women belonging to BPL families',
        documents: ['Ration Card', 'Aadhar Card', 'BPL Certificate'],
        benefits: 'Free LPG connection and subsidy on refills',
        howToApply: 'Apply at the nearest LPG distributor with your BPL certificate and KYC documents.',
        officialLink: 'https://www.pmuy.gov.in/'
    },
    {
        title: 'PM SVANidhi',
        category: 'Employment',
        description: 'Micro-credit facility for street vendors.',
        eligibility: 'Street vendors in urban and peri-urban areas',
        documents: ['Voter ID', 'Certificate of Vending'],
        benefits: 'Working capital loan up to Rs. 10,000',
        howToApply: 'Street vendors can apply via the portal through a digital onboarding process conducted by ULBs.',
        officialLink: 'https://pmsvanidhi.mohua.gov.in/'
    },
    {
        title: 'Jan Dhan Yojana (PMJDY)',
        category: 'General',
        description: 'National Mission for Financial Inclusion to ensure access to financial services.',
        eligibility: 'Any individual without a bank account',
        documents: ['Aadhar Card', 'PAN Card'],
        benefits: 'Zero balance account, Rupay debit card, Life insurance cover',
        howToApply: 'Visit any bank branch or Business Correspondent outlet with valid ID and address proof.',
        officialLink: 'https://pmjdy.gov.in/'
    },
    {
        title: 'PM Fasal Bima Yojana (PMFBY)',
        category: 'Farmers',
        description: 'Crop insurance for farmers against natural calamities.',
        eligibility: 'All farmers including sharecroppers and tenant farmers',
        documents: ['Land Records', 'Sowing Certificate'],
        benefits: 'Support for crop loss and stable income for farmers',
        howToApply: 'Apply through the official PMFBY portal or local bank branches where crop loans are availed.',
        officialLink: 'https://pmfby.gov.in/'
    },
    {
        title: 'Skill India Mission',
        category: 'Students',
        description: 'Initiative to train over 40 crore people in vocational skills.',
        eligibility: 'Youth between 15 to 35 years',
        documents: ['Aadhar Card', 'Education Certificate'],
        benefits: 'Certified skill training and job placement assistance',
        howToApply: 'Register on the Skill India portal and choose a training center based on your preferred trade.',
        officialLink: 'https://www.skillindia.gov.in/'
    },
    {
        title: 'Kusum Yojana',
        category: 'Farmers',
        description: 'Solar pumps and grid-connected solar power plants for farmers.',
        eligibility: 'Individual farmers, cooperatives, Panchayats',
        documents: ['Land Ownership Document', 'Aadhar Card'],
        benefits: 'Subsidy on solar pump installation',
        howToApply: 'Apply through the official state renewable energy agency portal with land ownership details.',
        officialLink: 'https://mnre.gov.in/'
    },
    {
        title: 'One Rank One Pension (OROP)',
        category: 'Senior Citizen',
        description: 'Uniform pension to Armed Forces personnel retiring in the same rank with same length of service.',
        eligibility: 'Retired Armed Forces Personnel',
        documents: ['Service Records', 'PPO Copy'],
        benefits: 'Rationalized pension scales',
        howToApply: 'Pensions are automatically calculated and disbursed by the PCDA (Pensions) through banks.',
        officialLink: 'https://desw.gov.in/'
    },
    {
        title: 'Mahila Samman Savings Certificate',
        category: 'Women',
        description: 'Small savings scheme for women and girls.',
        eligibility: 'Women or girls (represented by guardians)',
        documents: ['Aadhar Card', 'Birth Certificate'],
        benefits: '7.5% fixed interest rate for 2 year period',
        howToApply: 'Visit your local Post Office to open a Mahila Samman Savings account with valid identity documents.',
        officialLink: 'https://www.indiapost.gov.in/'
    },
    {
        title: 'PM Vishwakarma Scheme',
        category: 'Employment',
        description: 'Support for traditional artisans and craftspeople.',
        eligibility: 'Artisans engaged in 18 traditional trades',
        documents: ['Aadhar Card', 'Skill Certification'],
        benefits: 'Stipend for training, toolkit incentive, collateral-free loans',
        howToApply: 'Apply at Common Service Centres (CSCs) using Biometric authentication and Aadhaar.',
        officialLink: 'https://pmvishwakarma.gov.in/'
    },
    {
        title: 'National Social Assistance Programme',
        category: 'Senior Citizen',
        description: 'Public assistance to citizens in case of unemployment, old age, sickness and disablement.',
        eligibility: 'BPL citizens, elderly, widows, disabled',
        documents: ['BPL Ration Card', 'Disability Certificate if applicable'],
        benefits: 'Monthly pension and family death benefits',
        howToApply: 'Verification is done at the Gram Panchayat/Municipality level based on local BPL registers.',
        officialLink: 'https://nsap.nic.in/'
    },
    {
        title: 'Digital India Internship Scheme',
        category: 'Students',
        description: 'Internship opportunity for students to learn under the Ministry of Electronics & IT.',
        eligibility: 'Final year undergraduate or post-graduate students',
        documents: ['College Recommendation', 'Academic Transcript'],
        benefits: 'Certification and stipend of Rs. 10,000 per month',
        howToApply: 'Submit applications through the MeitY internship portal when a new cohort is announced.',
        officialLink: 'https://meity.gov.in/'
    },
    {
        title: 'Self-Employment Scheme for MSMEs',
        category: 'Employment',
        description: 'Interest subvention on loans for micro and small enterprises.',
        eligibility: 'New or existing MSMEs with Udyam registration',
        documents: ['Udyam Registration', 'GST Certificate'],
        benefits: '2% interest subvention on incremental loans',
        howToApply: 'Eligible MSMEs can apply through scheduled commercial banks after obtaining Udyam registration.',
        officialLink: 'https://msme.gov.in/'
    },
    {
        title: 'PM Poshan Shakti Nirman (Mid Day Meal)',
        category: 'General',
        description: 'Providing nutritional meals to children in government schools.',
        eligibility: 'Students in Class I to VIII in government-aided schools',
        documents: ['School Enrollment'],
        benefits: 'One free hot nutritional meal every school day',
        howToApply: 'Meals are provided directly to enrolled students in government and government-aided schools.',
        officialLink: 'https://pmposhan.education.gov.in/'
    },
    {
        title: 'Solar Rooftop Subsidy Scheme',
        category: 'Housing',
        description: 'Encouraging households to install solar panels on roofs.',
        eligibility: 'Residential house owners',
        documents: ['Electricity Bill', 'Property Tax Receipt'],
        benefits: 'Up to 40% subsidy on installation cost',
        howToApply: 'Register on the Solar Rooftop portal and choose an empanelled vendor for installation.',
        officialLink: 'https://solarrooftop.gov.in/'
    },
    {
        title: 'Innovation in Science Pursuit for Inspired Research (INSPIRE)',
        category: 'Students',
        description: 'Attracting young talent to study science and take research as a career.',
        eligibility: 'Top 1% students in board exams or competitive exams',
        documents: ['Academic Records', 'Entrance Rank Certificate'],
        benefits: 'Scholarships and fellowships for higher education and PhD',
        howToApply: 'Apply online on the INSPIRE Department of Science & Technology portal with academic certificates.',
        officialLink: 'https://online-inspire.gov.in/'
    },
    {
        title: 'Livestock Insurance Scheme',
        category: 'Farmers',
        description: 'Protection to farmers and cattle rearers against loss of animals.',
        eligibility: 'Owners of milch cattle and draft animals',
        documents: ['Animal Health Certificate', 'Ear Tag Number'],
        benefits: 'Insurance payout in case of animal death due to disease or accident',
        howToApply: 'Contact the local Veterinary Officer or Livestock Development Officer to register your animals.',
        officialLink: 'https://dahd.nic.in/'
    },
    {
        title: 'PM ScHool for Rising India (PM-SHRI)',
        category: 'Students',
        description: 'Upgrading schools to showcase all components of the National Education Policy.',
        eligibility: 'Government schools selected for upgrade',
        documents: ['UDISE Code'],
        benefits: 'Modern infrastructure, smart classrooms, and quality teaching',
        howToApply: 'Schools are selected based on UDISE+ data and state government recommendations.',
        officialLink: 'https://pmshrischools.education.gov.in/'
    },
    {
        title: 'Varishtha Pension Bima Yojana',
        category: 'Senior Citizen',
        description: 'Pension scheme for senior citizens through LIC.',
        eligibility: 'Citizens aged 60 years and above',
        documents: ['Age Proof', 'PAN Card'],
        benefits: 'Guaranteed pension based on a rate of return',
        howToApply: 'Contact any authorized LIC branch to fill the application for immediate annuity/pension.',
        officialLink: 'https://licindia.in/'
    },
    {
        title: 'Kisan Credit Card (KCC) Scheme',
        category: 'Farmers',
        description: 'Timely credit support to farmers for their cultivation and other needs.',
        eligibility: 'Individual/joint borrowers, tenant farmers',
        documents: ['Land Records', 'KCC Passbook'],
        benefits: 'Low-interest loans for crops and working capital',
        howToApply: 'Fill the KCC application form at your local agricultural bank branch and provide land record evidence.',
        officialLink: 'https://www.rbi.org.in/'
    },
    {
        title: 'Deen Dayal Upadhyaya Antyodaya Yojana (DAY-NRLM)',
        category: 'Women',
        description: 'Strengthening Self Help Groups (SHGs) for rural poor women.',
        eligibility: 'Rural poor households represented by a woman member',
        documents: ['BPL Card', 'SHG Membership Proof'],
        benefits: 'Access to formal credit and livelihood opportunities',
        howToApply: 'Women can join a local Self Help Group (SHG) which is further linked to banks for credit support.',
        officialLink: 'https://aajeevika.gov.in/'
    },
    {
        title: 'PM Matsya Sampada Yojana',
        category: 'Farmers',
        description: 'Focused development of the fisheries sector.',
        eligibility: 'Fishers, fish farmers and fish workers',
        documents: ['Fisherman ID', 'Address Proof'],
        benefits: 'Financial assistance for boats, cages, and cold storage',
        howToApply: 'Submit an application through the district fisheries office or via the PMMSY portal.',
        officialLink: 'https://pmmsy.dof.gov.in/'
    },
    {
        title: 'Cyber Shikshaa Programme',
        category: 'Women',
        description: 'Skilling women in cybersecurity.',
        eligibility: 'Female graduates from Tier 2 and Tier 3 cities',
        documents: ['Degree Certificate', 'Income Proof'],
        benefits: 'Free cybersecurity training and job assistance',
        howToApply: 'Register for training slots on the Microsoft/NIELIT portal specifically for the Cyber Shikshaa cohort.',
        officialLink: 'https://www.meity.gov.in/'
    },
    {
        title: 'Antyodaya Anna Yojana (AAY)',
        category: 'General',
        description: 'Highly subsidized food grains to the poorest of the poor.',
        eligibility: 'Poorest of BPL families',
        documents: ['AAY Ration Card', 'Aadhar Card'],
        benefits: '35kg of food grains per month at highly subsidized price',
        howToApply: 'AAY ration cards are issued by local Food & Civil Supplies departments based on income verification.',
        officialLink: 'https://dfpd.gov.in/'
    },
    {
        title: 'National Means cum Merit Scholarship (NMMS)',
        category: 'Students',
        description: 'Financial help to meritorious students of economically weaker sections.',
        eligibility: 'Class IX students with 55% marks and family income < 3.5 Lakh',
        documents: ['Income Certificate', 'Class VIII Marksheet'],
        benefits: 'Scholarship of Rs. 12,000 per annum',
        howToApply: 'Students must appear for the selection exam conducted by states and apply on the NSP portal.',
        officialLink: 'https://scholarships.gov.in/'
    },
    {
        title: 'PMAY-Gramin',
        category: 'Housing',
        description: 'Providing pucca houses with basic amenities to rural homeless.',
        eligibility: 'Homeless rural families in SECC 2011 list',
        documents: ['Voter ID', 'Aadhar Card', 'Bank Passbook'],
        benefits: 'Financial assistance of Rs. 1.20 Lakh to Rs. 1.30 Lakh',
        howToApply: 'Housing grants are disbursed to SECC listed beneficiaries after verification by local Panchayats.',
        officialLink: 'https://pmayg.nic.in/'
    },
    {
        title: 'PM Bharatiya Janaushadhi Pariyojana',
        category: 'General',
        description: 'Making quality medicines available at affordable prices.',
        eligibility: 'All citizens can purchase',
        documents: ['Medical Prescription'],
        benefits: 'Medicines at 50% to 90% cheaper rates than branded counterparts',
        howToApply: 'Medicines can be purchased from any Janaushadhi Kendra with a valid prescription.',
        officialLink: 'http://janaushadhi.gov.in/'
    },
    {
        title: 'Paramparagat Krishi Vikas Yojana',
        category: 'Farmers',
        description: 'Promoting organic farming and cluster-based certification.',
        eligibility: 'Groups of farmers with 50 or more members',
        documents: ['Cluster Membership', 'Land Records'],
        benefits: 'Support for organic seeds, harvesting and transport',
        howToApply: 'Form a cluster of at least 50 farmers or join an existing one under the local agriculture office.',
        officialLink: 'https://dsh.gov.in/'
    },
    {
        title: 'Vande Bharatam Internship Program',
        category: 'General',
        description: 'Opportunities for youth to experience government work culture.',
        eligibility: 'Undergraduates and graduates under 30 years',
        documents: ['Academic Certificates', 'ID Proof'],
        benefits: 'Certificate of experience and network with mentors',
        howToApply: 'Apply through MyGov portal during open calls for various government ministry internships.',
        officialLink: 'https://www.innovateindia.mygov.in/'
    },
    {
        title: 'PM-eBus Sewa Scheme',
        category: 'Housing',
        description: 'Enhancing green mobility in urban areas by deploying 10,000 electric buses.',
        eligibility: 'Tier 2 and Tier 3 cities across states',
        documents: ['City Transit Authority Approval'],
        benefits: 'Reduced pollution and modern public transport',
        howToApply: 'Implementation is handled by state and city transport authorities on a PPP model.',
        officialLink: 'https://mohua.gov.in/'
    },
    {
        title: 'BharatNet Project',
        category: 'General',
        description: 'Connecting Gram Panchayats with high-speed broadband connectivity.',
        eligibility: 'Rural households and Gram Panchayats',
        documents: ['Residence Proof'],
        benefits: 'High-speed internet at local level',
        howToApply: 'Service availability is linked to local CSC or FTTH providers in connected Panchayats.',
        officialLink: 'https://bbnl.nic.in/'
    },
    {
        title: 'Pradhan Mantri Kaushal Vikas Yojana (PMKVY) 4.0',
        category: 'Students',
        description: 'Flagship skill development program to provide job-ready skills.',
        eligibility: 'Indian youth (15-45 years)',
        documents: ['Aadhar Card', 'Education Certificate'],
        benefits: 'Certified skill training and financial rewards',
        howToApply: 'Visit the PMKVY portal to find a training partner near you and attend one of the orientation sessions.',
        officialLink: 'https://pmkvyofficial.org/'
    },
    {
        title: 'Mission Shakti - Sambal',
        category: 'Women',
        description: 'Scheme for safety, security and empowerment of women.',
        eligibility: 'Women in distress and those seeking empowerment',
        documents: ['Identity Proof', 'Income Certificate'],
        benefits: 'Access to shelter, legal aid, and counseling',
        howToApply: 'Contact the One Stop Centres (OSCs) or call the Women Helpline number 181 for assistance.',
        officialLink: 'https://wcd.nic.in/'
    },
    {
        title: 'Rashtriya Krishi Vikas Yojana (RKVY)',
        category: 'Farmers',
        description: 'Holistic development of agriculture and allied sectors.',
        eligibility: 'State agriculture departments and farmers',
        documents: ['Land Records'],
        benefits: 'Resource support for diverse agriculture projects',
        howToApply: 'Apply through the state agriculture department with project proposals for sustainable farming.',
        officialLink: 'https://rkvy.nic.in/'
    },
    {
        title: 'PM Development Initiative for North East Region (PM-DevINE)',
        category: 'General',
        description: 'Infrastructure and social development in the North East.',
        eligibility: 'Residents of North Eastern states',
        documents: ['State Domicile Certificate'],
        benefits: 'Improved infrastructure and life quality in NE states',
        howToApply: 'Development projects are recommended by state NE councils and implemented by central ministries.',
        officialLink: 'https://mdoner.gov.in/'
    },
    {
        title: 'Samagra Shiksha Abhiyan',
        category: 'Students',
        description: 'Unified scheme for school education from pre-school to Class XII.',
        eligibility: 'Students in government schools',
        documents: ['School ID'],
        benefits: 'Quality education and improved school infrastructure',
        howToApply: 'Benefits are delivered directly via government and local municipality schools.',
        officialLink: 'https://samagra.education.gov.in/'
    },
    {
        title: 'Gobar-Dhan (Galvanizing Organic Bio-Agro Resources Dan) Scheme',
        category: 'Farmers',
        description: 'Supporting biodegradable waste management in villages.',
        eligibility: 'Gram Panchayats and rural entrepreneurs',
        documents: ['Village Revenue Records'],
        benefits: 'Converting waste into wealth and energy',
        howToApply: 'Local administrative units and Gram Panchayats apply to the Jal Shakti department for plant funding.',
        officialLink: 'https://sbm.gov.in/gobardhan/'
    },
    {
        title: 'PM-International Solar Alliance (ISA) Star-C',
        category: 'General',
        description: 'Solar research and capacity building program.',
        eligibility: 'Students and researchers in solar energy',
        documents: ['PhD or Masters Transcript'],
        benefits: 'Global network and advanced research support',
        howToApply: 'Submit research abstracts or applications for training through the official ISA channel.',
        officialLink: 'https://isolaralliance.org/'
    },
    {
        title: 'Beti Bachao Beti Padhao (BBBP)',
        category: 'Women',
        description: 'Social campaign aiming to generate awareness and improve welfare services for girls.',
        eligibility: 'Girl children and their families',
        documents: ['Birth Certificate'],
        benefits: 'Protection of girl child and education support',
        howToApply: 'Implementation is campaign-based; residents follow district-wise guidelines for specific assistance.',
        officialLink: 'https://wcd.nic.in/beti-bachao-beti-padhao'
    },
    {
        title: 'Integrated Child Development Services (ICDS)',
        category: 'Women',
        description: 'Providing primary healthcare, nutrition, and non-formal education to preschoolers.',
        eligibility: 'Children below 6 years and pregnant/lactating women',
        documents: ['Aadhar Card', 'Hospital Card'],
        benefits: 'Nutrional support and healthcare access',
        howToApply: 'Visit the nearest Anganwadi center to register child or mother details for periodic benefits.',
        officialLink: 'https://wcd.nic.in/'
    },
    {
        title: 'PM-JAY Senior Citizen Health Cover',
        category: 'Senior Citizen',
        description: 'Expanded health cover specifically for seniors over 70.',
        eligibility: 'Citizens aged 70 and above',
        documents: ['Age Proof', 'Aadhar Card'],
        benefits: 'Additional health insurance cover over existing limits',
        howToApply: 'Seniors can use their existing PM-JAY card or apply for a fresh age-based verification on the portal.',
        officialLink: 'https://pmjay.gov.in/'
    },
    {
        title: 'Kisan Call Center (KCC) Support',
        category: 'Farmers',
        description: '24/7 telephonic technical guidance for farmers.',
        eligibility: 'All farmers of India',
        documents: ['None required'],
        benefits: 'Expert advice on crops, weather and markets',
        howToApply: 'Dial the toll-free number 1800-180-1551 to speak directly with an agricultural graduate.',
        officialLink: 'https://agricoop.gov.in/'
    },
    {
        title: 'One Nation One Subscription (ONOS)',
        category: 'Students',
        description: 'Countrywide access to scientific journals and databases for students and researchers.',
        eligibility: 'Students in higher educational institutions',
        documents: ['Institutional ID'],
        benefits: 'Free access to high-quality global research materials',
        howToApply: 'Register using the institutional email or through the single sign-on portal on the SWAYAM platform.',
        officialLink: 'https://swayam.gov.in/'
    },
    {
        title: 'PM Surya Ghar: Muft Bijli Yojana',
        category: 'Housing',
        description: 'Providing free electricity to 1 crore households by providing a subsidy for solar plants.',
        eligibility: 'Resident Indian households with suitable roof space.',
        documents: ['Consumer ID (Electricity Bill)', 'Aadhar Card', 'Roof Rights Proof'],
        benefits: 'Up to 300 units of free electricity per month and subsidy up to Rs. 78,000.',
        howToApply: 'Apply through the designated Muft Bijli portal and submit rooftop photos for approval.',
        officialLink: 'https://pmsuryaghar.gov.in/'
    },
    {
        title: 'Lakhpati Didi Scheme',
        category: 'Women',
        description: 'Empowering 3 crore women in Self Help Groups to earn a sustainable annual income of at least Rs. 1 Lakh.',
        eligibility: 'Women members of verified Self Help Groups (SHGs).',
        documents: ['SHG Membership Certificate', 'Aadhar Card', 'Skill Training Receipt'],
        benefits: 'Business skill training, financial literacy, and credit assistance.',
        howToApply: 'Apply via your local SHG cluster office or by registering on the NRLM portal for Livelihood training.',
        officialLink: 'https://nrlm.gov.in/'
    },
    {
        title: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)',
        category: 'Women',
        description: 'Maternity benefit program for pregnant and lactating mothers for the first two live births.',
        eligibility: 'Pregnant and lactating mothers in the first pregnancy.',
        documents: ['MCP Card (Mother-Child Protection)', 'Aadhar Card', 'Bank Passbook'],
        benefits: 'Cash incentive of Rs. 5,000 in three installments.',
        howToApply: 'Registration is done at Anganwadi centers or Government Health facilities within 150 days of LMP.',
        officialLink: 'https://wcd.nic.in/schemes/pradhan-mantri-matru-vandana-yojana'
    },
    {
        title: 'PM-JANMAN (Tribal Mission)',
        category: 'General',
        description: 'Holistic development of Particularly Vulnerable Tribal Groups (PVTGs).',
        eligibility: 'Members of 75 identified PVTG communities across India.',
        documents: ['Caste Certificate (PVTG)', 'Aadhar Card', 'Residence Proof'],
        benefits: 'Housing, clean water, healthcare, and education infrastructure support.',
        howToApply: 'Identification and enrollment are done by dedicated tribal outreach mobile units in specific habitations.',
        officialLink: 'https://tribal.nic.in/'
    },
    {
        title: 'Namo Drone Didi Scheme',
        category: 'Farmers',
        description: 'Providing drones to 15,000 women Self Help Groups for rental services to farmers.',
        eligibility: 'Women SHGs trained in drone operation (Drone Pilots).',
        documents: ['Drone Pilot License', 'SHG Registration', 'Aadhar Card'],
        benefits: 'Training in drone flying and repair, plus equipment for rural entrepreneurship.',
        howToApply: 'Nominate your SHG through the Agriculture Department portal for the Drone Pilot training cohort.',
        officialLink: 'https://agriculture.gov.in/'
    },
    {
        title: 'PM-PRANAM (Fertilizer Reform)',
        category: 'Farmers',
        description: 'Restoration, Awareness, Nourishment and Amelioration of Mother Earth for reducing chemical fertilizer usage.',
        eligibility: 'State governments and farming communities adopting organic farming.',
        documents: ['Soil Health Card', 'Farmer Registration'],
        benefits: 'Grant to states for developing alternative fertilizer infrastructure.',
        howToApply: 'Assistance is state-allocated; farmers can enroll through district soil health societies.',
        officialLink: 'https://chemicals.nic.in/'
    },
    {
        title: 'PM-USHA (Higher Education)',
        category: 'Students',
        description: 'Pradhan Mantri Uchchatar Shiksha Abhiyan for improving quality of state higher educational institutions.',
        eligibility: 'State-level colleges and universities.',
        documents: ['NAAC Accreditation', 'AISHE Code'],
        benefits: 'Strategic grants for infrastructure and faculty development.',
        howToApply: 'Educational institutions apply with project proposals on the PM-USHA national portal.',
        officialLink: 'https://education.gov.in/'
    },
    {
        title: 'SHRESHTA (SC Students)',
        category: 'Students',
        description: 'Scheme for Residential Education for Students in High Schools in Targeted Areas for quality education.',
        eligibility: 'Meritorious SC students from low-income families (income < 2.5 Lakh).',
        documents: ['Caste Certificate', 'Income Certificate', 'Academic Transcript'],
        benefits: 'Full scholarship covering school fees and hostel charges in top private schools.',
        howToApply: 'Students need to clear the NETS entrance exam to get placement in CBSE affiliated private schools.',
        officialLink: 'https://shreshta.nsa.gov.in/'
    },
    {
        title: 'PM-Vidyalaxmi Scheme',
        category: 'Students',
        description: 'Unified portal for students seeking education loans and scholarships.',
        eligibility: 'Students pursuing higher education in India or abroad.',
        documents: ['Admission Letter', 'Fee Structure', 'PAN Card of Applicant/Parent'],
        benefits: 'Easy access to 40+ banks for interest-friendly education loans.',
        howToApply: 'Register on the Vidyalaxmi portal and file a Common Education Loan Application Form (CELAF) for any bank.',
        officialLink: 'https://www.vidyalakshmi.co.in/'
    },
    {
        title: 'Mission Vatsalya',
        category: 'General',
        description: 'Child protection services and child welfare scheme for children in distress.',
        eligibility: 'Orphans, abandoned, or surrendered children and those in conflict with law.',
        documents: ['Birth Certificate', 'Police Report if applicable'],
        benefits: 'Sustenance, education, and psychological support via Child Care Institutions.',
        howToApply: 'Contact the local Child Welfare Committee (CWC) or the district Child Protection Unit for intervention.',
        officialLink: 'https://wcd.nic.in/'
    },
    {
        title: 'PM-MITRA (Textile Parks)',
        category: 'Employment',
        description: 'Mega Integrated Textile Region and Apparel parks to boost the textile sector.',
        eligibility: 'Entrepreneurs, startups, and textile workers.',
        documents: ['Business Registration', 'Project Report'],
        benefits: 'Integrated value chain infrastructure and job creation.',
        howToApply: 'Businesses apply to the Ministry of Textiles for setting up units in designated MITRA parks.',
        officialLink: 'https://texmin.nic.in/'
    },
    {
        title: 'National Pension Scheme for Traders',
        category: 'Senior Citizen',
        description: 'Old age protection and social security for small traders and self-employed.',
        eligibility: 'Self-employed traders with annual turnover < 1.5 Crore, aged 18-40.',
        documents: ['GSTIN (if applicable)', 'Aadhar Card', 'Savings Bank Account'],
        benefits: 'Minimum assured pension of Rs. 3,000 per month after age 60.',
        howToApply: 'Self-enrollment is available via the PM-SYM portal or through Common Service Centres.',
        officialLink: 'https://maandhan.in/'
    },
    {
        title: 'Pradhan Mantri Vaya Vandana Yojana',
        category: 'Senior Citizen',
        description: 'Retirement cum pension scheme for seniors providing immediate annuity.',
        eligibility: 'Citizens aged 60 and above.',
        documents: ['Age Proof', 'Aadhar Card', 'Cancelled Cheque'],
        benefits: 'Guaranteed interest of 7.4% per annum for a term of 10 years.',
        howToApply: 'Subscribe to the plan online via the LIC website or visit any authorized LIC agent.',
        officialLink: 'https://onlineservices.licindia.in/'
    },
    {
        title: 'SVAMITVA Scheme',
        category: 'Housing',
        description: 'Survey of Villages and Mapping with Improvised Technology in Village Areas.',
        eligibility: 'Rural property owners across India.',
        documents: ['Aadhar Card', 'Existing Land Records'],
        benefits: 'Property Cards (Gharauni) enabling rural owners to use property as collateral.',
        howToApply: 'Property cards are issued following a drone-based survey coordinated by state revenue departments.',
        officialLink: 'https://svamitva.nic.in/'
    },
    {
        title: 'PM-KUSUM (Component B)',
        category: 'Farmers',
        description: 'Individual farmers to install standalone solar agriculture pumps.',
        eligibility: 'Individual/Group farmers owning at least 0.5 acres of land.',
        documents: ['Land Title Deed', 'Bank Details', 'Aadhar Card'],
        benefits: '60% subsidy for solar pump installation.',
        howToApply: 'Apply through the state-specific nodal agency portal for renewable energy with land documents.',
        officialLink: 'https://pmkusum.mnre.gov.in/'
    }
];

const importData = async () => {
    try {
        await Scheme.deleteMany();
        console.log('Schemes Cleared');

        await Scheme.insertMany(schemes);
        console.log('Schemes Imported into MongoDB!');
        
        // Ensure an admin exists
        const adminExists = await Admin.findOne({ email: 'admin@gov.com' });
        if(!adminExists) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('admin123', salt);
            await Admin.create({ email: 'admin@gov.com', password: hashedPassword });
            console.log('Default Admin created: admin@gov.com / admin123');
        }

        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
}

importData();
