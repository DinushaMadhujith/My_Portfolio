import gemStart from '../../Images/Gem app/Startpage.jpeg'
import gemHome from '../../Images/Gem app/Home.jpeg'
import gemDetect from '../../Images/Gem app/detect.jpeg'
import gemCut from '../../Images/Gem app/cut.jpeg'
import gemHistory from '../../Images/Gem app/History.jpeg'
import siaModules from '../../Images/Sales/moduleselector.jpeg'
import siaSales from '../../Images/Sales/sale dashboard.jpeg'
import siaAdmin from '../../Images/Sales/admindashboard.jpeg'
import carHome from '../../Images/carprice/home.png'
import carPredict from '../../Images/carprice/prediction.png'
import carExplore from '../../Images/carprice/explore.png'
import houseHome from '../../Images/houseprice/home.png'
import housePredict from '../../Images/houseprice/predict.png'
import houseExplore from '../../Images/houseprice/explore.png'
import travelBoard from '../../Images/UIUX/travellingapp.jpeg'
import travelLand from '../../Images/UIUX/LAND.png'
import travelContribute from '../../Images/UIUX/cONTRIBUTES.png'
import travelDiscovery from '../../Images/UIUX/HOME.png'
import travelRank from '../../Images/UIUX/RANK.png'

export const projects = [
 { name:'Sales Incentive Automation (SIA) — Sri Lanka Telecom PLC', featured:true, category:'Enterprise', role:'Team Project Lead / Software Engineer',
  desc:'An enterprise-level system designed to automate sales incentive calculations, business rules, validation, approvals, dashboards, and reporting.',
  tech:['Flutter','Django','DRF','React','JavaScript','Oracle','FastAPI','REST APIs'],
  features:['Team coordination & task management','Requirement analysis & solution design','Backend and frontend development','API development & integration','Incentive calculation & business rules','Approval workflows & reporting','Database integration','UAT support, debugging & enhancements'],
  screenType:'desktop',
  screenLabel:'SIA UI Showcase',
  screens:[
   { title:'Enterprise Module Selector', tag:'Modules', src:siaModules, caption:'Role-based launchpad unifying 10 enterprise modules including API Health, Sales Forecasting, Sales Incentive, Dealer, Manager Incentive, Contact Center, Multi-Tenant, and Micro-Business.' },
   { title:'Sales Incentive Module Dashboard', tag:'Sales UI', src:siaSales, caption:'Executive performance & payout workspace with multi-criteria filters, 6-tier approval progress pipeline, grand total cards, and Stage 1–3 service-type KPI breakdowns.' },
   { title:'Admin Command Center', tag:'Admin UI', src:siaAdmin, caption:'Real-time API telemetry & observability console featuring Live Module Health Matrix, audit logs, active sessions, 7-day latency/usage charts, and automated system diagnostics.' }
  ],
  github:'', demo:'' },
 { name:'GemLens AI — Precision Gem Identification App', featured:true, category:'Mobile App · Flutter UI/UX', role:'Mobile App & UI/UX Designer / Developer',
  desc:'A sleek dark-emerald Flutter mobile application crafted for AI-powered gemstone identification, physical property input, cut optimization, and analysis history tracking.',
  tech:['Flutter','Dart','UI/UX Design','Material Design','AI Integration','Mobile App'],
  features:[
   'Minimalist dark-emerald Studio Edition branding & splash',
   'Personalized studio dashboard with Gem of the Day',
   'Visual gem capture & upload with facet guide overlay',
   'Physical properties form (RI, Specific Gravity, Mohs, Color)',
   'AI cut recommendation with interactive aspect-ratio slider',
   'Filterable analysis history with verification & favorites'
  ],
  screenType:'mobile',
  screenLabel:'Flutter UI Showcase',
  screens:[
   { title:'Studio Home Dashboard', tag:'Home', src:gemHome, caption:'Personalized welcome screen featuring quick-action cards (Analyze Gemstone & Cut Guide), Gem of the Day spotlight, recent analyses, and floating scan CTA.' },
   { title:'Detect Gemstone', tag:'Detect', src:gemDetect, caption:'Camera capture & upload canvas with faceted stone guide paired with Refractive Index, Specific Gravity, Mohs Hardness, and Color property inputs.' },
   { title:'Cut Recommendation', tag:'Cut Guide', src:gemCut, caption:'AI cut optimizer accepting gemstone type, refractive index, carat weight, millimeter dimensions, and a live Target Aspect Ratio slider.' },
   { title:'Analysis History', tag:'History', src:gemHistory, caption:'Chronological inspection archive grouped by date with filter chips (All, Detection, Cut Rec, Fav), verification badges, and favorite toggles.' },
   { title:'Splash & Launch Screen', tag:'Splash', src:gemStart, caption:'Dark obsidian-emerald onboarding splash screen showcasing the glowing GemLens AI emblem, Precision Gem Identification badge, and studio version.' }
  ],
  github:'', demo:'' },
 { name:'Car Price Prediction — ML Web App', featured:true, category:'Machine Learning · Model Training', role:'ML Engineer & App Developer',
  desc:'An interactive machine learning web application built to estimate used car market values and visualize automotive pricing trends across brands, years, and vehicle specifications.',
  tech:['Python','Machine Learning','Scikit-learn','Streamlit','Pandas','Matplotlib'],
  features:[
   'Trained regression model on multi-feature vehicle records',
   'Interactive prediction dashboard for 11 vehicle parameters',
   'Controls for brand, year, km driven, mileage, CC & bhp',
   'Seller, fuel, transmission, owner type & seat selectors',
   'EDA view with price distribution histogram & data table',
   'Average selling price visualizations by brand and year'
  ],
  screenType:'desktop',
  screenLabel:'ML App Showcase',
  screens:[
   { title:'Car Price Prediction Dashboard', tag:'Predict', src:carPredict, caption:'Interactive ML inference interface accepting brand, manufacturing year, kilometers driven, mileage, engine capacity (CC), max power (bhp), fuel, transmission, and owner details.' },
   { title:'Explore Car Data (EDA)', tag:'Explore', src:carExplore, caption:'Exploratory data analysis view presenting raw vehicle records alongside a price distribution histogram, average price by brand bar chart, and average price by year trendline.' },
   { title:'App Home & Overview', tag:'Home', src:carHome, caption:'Clean dark-mode landing view introducing the predictive car valuation workflow and market exploration capabilities.' }
  ],
  github:'', demo:'' },
 { name:'House Price Prediction — ML Web App', featured:true, category:'Machine Learning · Model Training', role:'ML Engineer & App Developer',
  desc:'An end-to-end real estate valuation and exploratory analytics application trained on housing attributes to predict property prices and inspect market distributions interactively.',
  tech:['Python','Machine Learning','Scikit-learn','Streamlit','Pandas','Seaborn'],
  features:[
   'Trained regression pipeline on 545-record housing dataset',
   'Sidebar feature controls for area, bedrooms, bathrooms & stories',
   'Binary amenity toggles (main road, guest room, basement, AC)',
   'Live structured feature table & instant price prediction readout',
   'Summary statistics (mean, std, quartiles) & KDE distribution plot',
   'Interactive area-range slider filtering across property records'
  ],
  screenType:'desktop',
  screenLabel:'ML App Showcase',
  screens:[
   { title:'Housing Price Prediction', tag:'Predict', src:housePredict, caption:'Real-time prediction workspace combining sidebar feature sliders (square footage, rooms, amenities), structured input preview table, and predicted property valuation.' },
   { title:'Housing Data Exploration', tag:'Explore', src:houseExplore, caption:'Interactive EDA dashboard displaying dataset overview, descriptive statistics across 545 entries, KDE price distribution chart, and dynamic square-footage range filtering.' },
   { title:'App Home & Overview', tag:'Home', src:houseHome, caption:'Landing page outlining predictive real estate pricing based on area, bedroom count, and furnishing features alongside housing trend exploration.' }
  ],
  github:'', demo:'' },
 { name:'Aetheria (Sri Lanka Explorer) — Travel App UI/UX', featured:true, category:'UI/UX Design · Mobile Concept', role:'UI/UX Designer',
  desc:'A gamified dark-navy and gold mobile travel app UI designed around exploring Sri Lanka—turning iconic landmarks into interactive 3D map quests, field telemetry HUDs, XP leaderboards, and peer-verified discoveries.',
  tech:['UI/UX Design','Mobile App UI','Gamification','Design System','Prototyping','Interactive Maps'],
  features:[
   'SYS.HUD home dashboard with active transit telemetry & quests',
   'Create & Contribute hub with 8 XP & monetized modules',
   'EXIF-verified discovery submission & consensus pipeline',
   'Prime Expedition League podium & sector rankings',
   'Interactive 3D Sri Lanka map with live GPS & locked regions',
   'Explorer Level 18 progression, streaks & achievement badges'
  ],
  screenType:'mobile',
  screenLabel:'Aetheria UI/UX',
  screens:[
   { title:'Aetheria Home & Telemetry HUD', tag:'Home HUD', src:travelLand, scroll:true, caption:'SYS.HUD V4.2 mobile home screen featuring 3-day exploration streaks, Central Highlands active transit telemetry, tactical field modules, protocol quests, 99% province mastery matrix, and live community feed.' },
   { title:'Create & Contribute Hub', tag:'Contribute', src:travelContribute, scroll:true, caption:'Expedition Guild Network hub showing Pioneer Cartographer LV18 status and 8 XP/monetized contribution modules including Add Place, Add Business, Upload Photo, Recommend Route, Guide Profile, and Active Pipeline.' },
   { title:'Create Discovery Submission', tag:'Discovery', src:travelDiscovery, scroll:true, caption:'Cartographer Bounty (+100 XP) submission flow with terrain classification tags, GPS geographic fix at 620m elevation, EXIF-verified photo uploader, trail hazard notes, and a 4-stage peer consensus pipeline.' },
   { title:'Sector Ranks & Leaderboard', tag:'Ranks', src:travelRank, scroll:true, caption:'Prime Expedition League leaderboard displaying Top Explorers podium (#1–#3), personal rank progress card (#2 Dinusha M. — 11,820 XP), active contenders list, and weekly Tier 1 Gold rewards.' },
   { title:'5-Screen Concept Showcase Board', tag:'UI Board', src:travelBoard, kind:'board', caption:'Overview concept suite showcasing the 3D Sri Lanka exploration map, Sigiriya landmark view, gamified quest checklist (+150 XP), Explorer profile badges, and personalized feed.' }
  ],
  github:'', demo:'' }
]
