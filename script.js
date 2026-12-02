const experience = [
  {project:"Public Rental Facility",period:"Apr 2024 – Aug 2026",company:"Miraean Construction Inc.",role:"Project Manager / Quantity Surveyor",location:"Biñan, Laguna",scope:"Government housing · Three 4-storey buildings · 203 units",items:["Managed project execution and stakeholder coordination.","Prepared billings, quantity takeoffs and cost monitoring.","Handled QA/QC, project reports, drawings and as-built documentation."],photos:[5,1,2,3]},
  {project:"Tradizo Terraces Enclave",period:"May 2022 – Jan 2024",company:"Paravisible Builders Inc.",role:"Project Manager",location:"Imus, Cavite",scope:"Three 6-storey buildings · CSA, land development, plumbing and fire protection",items:["Managed project completion, punchlists and rectifications.","Prepared billings, change orders and RFIs; monitored material and labour costs.","Coordinated testing, turnover records and client updates."],photos:[6,1,2]},
  {project:"Cool Suites Towers A & B",period:"Nov 2021 – May 2022",company:"Paravisible Builders Inc.",role:"Project-in-Charge",location:"Tagaytay, Cavite",scope:"Two 11-storey buildings · Architectural, plumbing and landscape works",items:["Managed site operations through project turnover.","Prepared progress billings and tracked remaining materials and labour.","Coordinated testing and turnover documents."],photos:[7,1,2]},
  {project:"Horizon Terraces Condominium 2 & 3",period:"Feb 2021 – Dec 2022",company:"Paravisible Builders Inc.",role:"Project Manager / In-Charge",location:"Tagaytay, Cavite",scope:"Two 6-storey buildings · Structural works",items:["Managed construction from layout through topping-off.","Coordinated management, contractors, residents and site teams.","Prepared billings, takeoffs and project cost monitoring."],photos:[8,1,2]},
  {project:"Bloom & Shore Residences",period:"Jan 2022 – Mar 2022",company:"Paravisible Builders Inc.",role:"Project-in-Charge",location:"Parañaque and Pasay, Metro Manila",scope:"Two condominium projects · Landscaping and plumbing works",items:["Managed landscaping and plumbing work execution.","Prepared billings, quantity takeoffs and project monitoring documents.","Coordinated approvals and project communication."],photos:[9,1,2,3]},
  {project:"DPWH Revetment Projects",period:"Dec 2020 – Feb 2021",company:"GRAIA Construction Corporation",role:"Office Engineer / Site Engineer",location:"Bacoor, Cavite",scope:"Government flood-control works · Revetments and land development",items:["Coordinated site activities, subcontractors and progress checks.","Prepared material estimates and assessed subcontractor billings."],photos:[10,1,2,3]},
  {project:"Idesia Dasmariñas",period:"Sep 2020 – Dec 2020",company:"Leonbuilt Construction and Development Corp.",role:"Project-in-Charge",location:"Dasmariñas, Cavite",scope:"Residential township · General construction",items:["Managed unit-level site work and QA/QC inspections.","Prepared material lists and delivery schedules; coordinated subcontractors and billings."],photos:[11,1,2,3]},
  {project:"SMDC Hope Residences",period:"May 2019 – Aug 2020",company:"Paravisible Builders Inc.",role:"Quantity Surveyor / Site Engineer",location:"Trece Martires, Cavite",scope:"Four 7-storey buildings · CSA, land development and landscaping",items:["Prepared quantity takeoffs and progress billings for multiple work packages.","Led concreting operations for one building and land development activities.","Prepared additional-work proposals and coordinated subcontractors."],photos:[12,1,2]}
];

const documents = [
  {title:"Public Rental Facility – Progress Report Summary",category:"Planning & Management",filter:"planning,construction",folder:"construction",file:"1. Public Rental Facility - Progress Report Summary.pdf",desc:"Project progress summary for a socialized housing construction project."},
  {title:"Public Rental Facility – Look Ahead Expenses",category:"Estimating & Cost Control",filter:"estimating,construction",folder:"construction",file:"10. Public Rental Facility - Look ahead expenses.pdf",desc:"Forward cost and expense monitoring for planned project activities."},
  {title:"Tradizo Terraces – Contract Monitoring",category:"Contract Administration",filter:"construction",folder:"construction",file:"11. Tradizo Terraces - Contract Monitoring.pdf",desc:"Contract documentation and monitoring for the Tradizo Terraces project."},
  {title:"Tradizo Terraces – Backcharge Letter",category:"Contract & Project Documentation",filter:"construction",folder:"construction",file:"12. Tradizo Terraces - Backcharge Letter.pdf",desc:"Formal backcharge correspondence and supporting project communication."},
  {title:"Tradizo Terraces – Fire Protection Functionality Testing",category:"QA/QC & Testing",filter:"construction",folder:"construction",file:"13. Tradizo Terraces Project - Functionality Testing - Fire Protection.pdf",desc:"Fire protection functionality testing and project turnover documentation."},
  {title:"Sample Document Monitoring",category:"Document Control",filter:"planning,construction",folder:"construction",file:"2. Sample Document Monitoring.pdf",desc:"Monitoring template for project documentation and technical submissions."},
  {title:"Tradizo Terraces – Billing and Collection",category:"Billing & Cost Reporting",filter:"estimating,construction",folder:"construction",file:"3. Tradizo Terraces - Billing and Collection.pdf",desc:"Billing, accomplishment and collection records for the Tradizo project."},
  {title:"Public Rental Facility – Scope Monitoring",category:"Scope & Progress Monitoring",filter:"planning,construction",folder:"construction",file:"4. Public Rental Facility - Scope Monitoring.pdf",desc:"Construction scope and progress monitoring for a government housing project."},
  {title:"Tradizo Terraces – Change Order: Main Gate",category:"Change Management",filter:"estimating,construction",folder:"construction",file:"5. Tradizo Terraces - Change Order - Main Gate.pdf",desc:"Change order documentation for main gate scope and construction requirements."},
  {title:"Horizon Terraces – RFI: Structural Works",category:"Technical Coordination",filter:"planning,construction",folder:"construction",file:"6. Horizon Terraces - RFI - Structural Works.pdf",desc:"Request for information and technical coordination for structural works."},
  {title:"Horizon Terraces – Submittal Monitoring",category:"Submittals & Document Control",filter:"planning,construction",folder:"construction",file:"7. Horizon Terraces - Submittal (SRF) Monitoring.pdf",desc:"Submittal register and review monitoring for Horizon Terraces."},
  {title:"Public Rental Facility – Budget Allocation",category:"Cost Control",filter:"estimating,construction",folder:"construction",file:"8. Public Rental Facility - Budget Allocation and Monitoring.pdf",desc:"Budget allocation and cost monitoring for project work packages."},
  {title:"Cool Suites – Pending Works Monitoring",category:"Project Monitoring",filter:"planning,construction",folder:"construction",file:"9. Cool Suites Project - Pending Works Monitoring.pdf",desc:"Tracking document for unresolved and pending construction works."},
  {title:"KTV Bar Makati – Complete Set of Plans",category:"Architectural & MEPF Drawings",filter:"plans",folder:"plans",file:"1. KTV Bar Makati - Complete Set of Plans.pdf",desc:"Complete set of plans prepared for a commercial project."},
  {title:"Las Villas – One-Storey Residential Plans",category:"Residential Plans",filter:"plans",folder:"plans",file:"2. Las Villas One Storey Residential Building - Set of Plans..pdf",desc:"Technical plan set for a one-storey residential building."},
  {title:"Pagsibol – Two-Storey Residential Plans",category:"Residential Plans",filter:"plans",folder:"plans",file:"3. Pagsibol 2 storey residential building - Set of Plans.pdf",desc:"Technical plan set for a two-storey residential building."},
  {title:"Luciano Warehouse – Set of Plans",category:"Commercial Plans",filter:"plans",folder:"plans",file:"4. Luciano Warehouse - Set of Plans.pdf",desc:"Plan set for a commercial warehouse structure."},
  {title:"Eagle Ridge – Three-Storey Residential Plans",category:"Residential Plans",filter:"plans",folder:"plans",file:"5. Eagle Ridge 3 storey Residential Building - Floor Plans.pdf",desc:"Floor plans for a three-storey residential building."},
  {title:"Proposed Concrete Bridge – Structural Plan",category:"Structural Plans",filter:"plans",folder:"plans",file:"6. Proposed Concrete Bridge - Structural Plan.pdf",desc:"Structural plan sample for a proposed concrete bridge."},
  {title:"Canlalay QRT Parking – Set of Plans",category:"Commercial & Civil Plans",filter:"plans",folder:"plans",file:"7. Canlalay QRT Parking - Set of Plans.pdf",desc:"Technical plan set for a parking and civil works project."},
  {title:"Horizon Terraces – CSA Construction Schedule",category:"Construction Schedule",filter:"planning",folder:"schedule",file:"1. Horizon Terraces - CSA Works - Construction Schedule.pdf",desc:"Construction schedule for CSA works on the Horizon Terraces project."},
  {title:"Soy Bueno – Fitout Schedule",category:"Fitout Schedule",filter:"planning",folder:"schedule",file:"2. Soy Bueno - Fitout Schedule.pdf",desc:"Fitout schedule and sequencing document for a commercial project."},
  {title:"Division 09 – Finishes Takeoff",category:"Quantity Takeoff",filter:"estimating",folder:"takeoffs",file:"1. Division 09 - Finishes - Sample Takeoff.pdf",desc:"Sample finishes takeoff showing material quantity measurement."},
  {title:"SMDC Fitouts – Drywall & Ceiling Takeoff",category:"Quantity Takeoff",filter:"estimating",folder:"takeoffs",file:"10. SMDC Fitouts - Drywall & Ceiling - Takeoff.pdf",desc:"Drywall and ceiling material takeoff for fitout work."},
  {title:"Foundation – Sample Takeoff",category:"Structural Takeoff",filter:"estimating",folder:"takeoffs",file:"11. Foundation - Sample Takeoff.pdf",desc:"Foundation quantity measurement and structural takeoff sample."},
  {title:"Division 03 – Structural Concrete Takeoff",category:"Quantity Takeoff",filter:"estimating",folder:"takeoffs",file:"2. Division 03 - Structural Concrete - Sample Takeoff.pdf",desc:"U.S. Division 03 structural concrete quantity takeoff sample."},
  {title:"Division 07 – Thermal & Moisture Protection",category:"Quantity Takeoff",filter:"estimating",folder:"takeoffs",file:"3. Division 07 - Thermal and Moisture Protection - Sample Takeoff.pdf",desc:"Sample takeoff covering thermal and moisture protection trades."},
  {title:"U.S. Masonry Takeoff Worksheet",category:"Bill of Quantities",filter:"estimating",folder:"takeoffs",file:"4. Sample US Masonry Takeoff Worksheet.pdf",desc:"U.S. masonry quantity worksheet and cost measurement sample."},
  {title:"Brookstone 45sqm Townhouse – Cost Proposal",category:"Cost Proposal & BOQ",filter:"estimating",folder:"takeoffs",file:"5. Brookstone Project Trece - 45sqm Townhouse - Cost Proposal.pdf",desc:"Residential cost proposal prepared for a 45sqm townhouse project."},
  {title:"Ola Bar – Bill of Materials",category:"Bill of Materials",filter:"estimating",folder:"takeoffs",file:"6. Ola Bar Renovation - Bill of Materials.pdf",desc:"Detailed renovation bill of materials for a commercial bar project."},
  {title:"Aluminum Doors & Windows – Takeoff",category:"Quantity Takeoff",filter:"estimating",folder:"takeoffs",file:"7. Sample Takeoff - Aluminum Doors and Windows.pdf",desc:"Dimensional takeoff for aluminum doors, windows and glazing."},
  {title:"Division 31 – Earthworks / Excavation",category:"Quantity Takeoff",filter:"estimating",folder:"takeoffs",file:"8. Division 31 - Earthworks - Support of Excavation Takeoff.pdf",desc:"U.S. Division 31 earthwork and excavation support takeoff sample."},
  {title:"Public Rental Facility – Bill of Quantities",category:"Bill of Quantities",filter:"estimating",folder:"takeoffs",file:"9. Public Rental Facility (General Construction) - Bill of Quantities.pdf",desc:"General construction BOQ for the Public Rental Facility project."},
  {title:"Procore – Estimator Core Tools",category:"Professional Certificate",filter:"certificates",folder:"certificates",file:"1. Procore Certification - Estimator Core Tools.pdf",desc:"Procore certification covering estimator core tools."},
  {title:"Procore – Project Manager Core Tools",category:"Professional Certificate",filter:"certificates",folder:"certificates",file:"2. Procore Certification - Project Manager Core Tools.pdf",desc:"Procore certification covering project manager core tools."},
  {title:"TESDA – Technical Drafting",category:"Technical Training Certificate",filter:"certificates",folder:"certificates",file:"3. TESDA Certificate of Completion - Technical Drafting.pdf",desc:"TESDA certificate of completion in technical drafting."},
  {title:"TESDA – Introduction to Bookkeeping",category:"Training Certificate",filter:"certificates",folder:"certificates",file:"4. TESDA Certificate of Completion - Introduction to Book Keeping.pdf",desc:"TESDA certificate of completion in introductory bookkeeping."},
  {title:"TESDA – Journalizing Transactions",category:"Training Certificate",filter:"certificates",folder:"certificates",file:"5. TESDA Certificate of Completion - Journalizing Transactions.pdf",desc:"TESDA certificate of completion in journalizing transactions."}
];

const experienceTabsEl=document.getElementById("experience-project-tabs");
const experienceDetailEl=document.getElementById("experience-detail");
experienceTabsEl.innerHTML=experience.map((item,index)=>`<a class="project-anchor" href="#project-${index+1}">${item.project}</a>`).join("");
experienceDetailEl.innerHTML=experience.map((item,index)=>`<article class="experience-card" id="project-${index+1}"><div class="experience-copy"><p class="eyebrow">${item.period}</p><h3>${item.project}</h3><p class="experience-employer">${item.role} · ${item.company}</p><p class="experience-location">${item.location}</p><p class="experience-scope">${item.scope}</p><ul>${item.items.map(text=>`<li>${text}</li>`).join("")}</ul></div><div class="experience-gallery">${item.photos.slice(1).map((photo,photoIndex)=>`<figure class="experience-photo"><img src="assets/project-photos/experience-page-${item.photos[0]}-${photo}.jpg" alt="${item.project} — project photo ${photoIndex+1}" loading="lazy"></figure>`).join("")}</div></article>`).join("");

const docEl=document.getElementById("document-grid");
const paginationEl=document.getElementById("document-pagination");
const pageSize=6;
let currentFilter="all";
let currentPage=1;
function renderDocs(){
  const visible=documents.filter(d=>currentFilter==="all"||d.filter.split(",").includes(currentFilter));
  const pageCount=Math.ceil(visible.length/pageSize);
  const pageDocs=visible.slice((currentPage-1)*pageSize,currentPage*pageSize);
  docEl.innerHTML=pageDocs.map(d=>`<article class="document-card" role="button" tabindex="0" data-index="${documents.indexOf(d)}"><div class="document-preview"><img src="assets/document-previews/${d.folder}/${encodeURI(d.file.replace(/\.pdf$/i,".jpg"))}" alt="Preview: ${d.title}" loading="lazy"></div><div class="document-body"><div class="document-category">${d.category}</div><h3>${d.title}</h3><p>${d.desc}</p><span class="document-open">Open original PDF ↗</span></div></article>`).join("");
  docEl.querySelectorAll(".document-card").forEach(card=>{
    const open=()=>openPdf(documents[Number(card.dataset.index)]);
    card.addEventListener("click",open);
    card.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();open()}});
  });
  paginationEl.innerHTML=Array.from({length:pageCount},(_,index)=>`<button class="page-button ${index+1===currentPage?"active":""}" data-page="${index+1}" aria-label="Page ${index+1}" aria-current="${index+1===currentPage?"page":"false"}">${index+1}</button>`).join("");
  paginationEl.querySelectorAll(".page-button").forEach(button=>button.addEventListener("click",()=>{currentPage=Number(button.dataset.page);renderDocs()}));
}
renderDocs();
document.querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>{b.classList.remove("active");b.setAttribute("aria-pressed","false")});
  button.classList.add("active");
  button.setAttribute("aria-pressed","true");
  currentFilter=button.dataset.filter;
  currentPage=1;
  renderDocs();
}));

const certEl=document.getElementById("certificate-links");
certEl.innerHTML=documents.filter(d=>d.filter==="certificates").map(d=>`<a href="assets/documents/certificates/${encodeURI(d.file)}" target="_blank" rel="noopener">${d.title.replace("Professional Certificate","Certificate").replace("Technical Training Certificate","Technical Drafting").replace("Training Certificate","Training")} <span>↗</span></a>`).join("");

const modal=document.getElementById("pdf-modal"), frame=document.getElementById("pdf-frame"), modalTitle=document.getElementById("modal-title"), modalOpen=document.getElementById("modal-open");
function openPdf(d){const path=`assets/documents/${d.folder}/${encodeURI(d.file)}`;modalTitle.textContent=d.title;modalOpen.href=path;frame.src=path+"#toolbar=1&navpanes=0";modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closePdf(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");frame.src="";document.body.style.overflow=""}
document.getElementById("modal-close").addEventListener("click",closePdf);
modal.addEventListener("click",e=>{if(e.target===modal)closePdf()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closePdf()});

function setTab(tabName){
  document.querySelectorAll("[data-panel]").forEach(panel=>{
    const active=panel.dataset.panel===tabName;
    panel.hidden=!active;
    panel.classList.toggle("active",active);
  });
  document.querySelectorAll("[data-tab-target]").forEach(button=>{
    const active=button.dataset.tabTarget===tabName;
    if(button.matches(".nav-tab")){
      button.setAttribute("aria-selected",String(active));
      button.classList.toggle("active",active);
    }
  });
  window.scrollTo(0,0);
}
document.querySelectorAll("[data-tab-target]").forEach(button=>button.addEventListener("click",()=>setTab(button.dataset.tabTarget)));
setTab("home");
document.getElementById("year").textContent=new Date().getFullYear();
