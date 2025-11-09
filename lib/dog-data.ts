// This file contains the data for all dog breeds

export interface Breed {
  id: string;
  name: string;
  image: string;
  subImage?: string; // Optional property for the second image
  galleryImages?: string[]; // Optional property for gallery images
  category: string;
  origin: string;
  temperament: string;
  lifespan: string;
  height: string;
  weight: string;
  description: string;
  care: {
    exercise: string;
    grooming: string;
    nutrition: string;
    health: string;
    training: string;
  };
  funFacts: string[];
}

export const dogBreeds: Breed[] = [
  // Sporting Dogs (Gun Dogs)
  // Retrievers
  {
    id: "labrador-retriever",
    name: "Labrador Retriever",
    image: "/images/labrador retriever copy.jpg",
    subImage: "/images/labrador/labrador-1.jpg",
    galleryImages: [
      "/images/labrador/pexels-abhishek-shivhare-71755610-8451424.jpg",
      "/images/labrador/pexels-mangalassery-5095299.jpg",
      "/images/labrador/labrador-4.jpg",
      "/images/labrador/labrador-3.jpg",
      "/images/labrador/labrador-2.jpg",
    ],
    category: "Sporting Dogs",
    origin: "Canada",
    temperament: "Friendly, Active, Outgoing",
    lifespan: "10-12 years",
    height: "21.5-24.5 inches",
    weight: "55-80 pounds",
    description:
      "The Labrador Retriever is one of the most popular dog breeds in the world. Known for their friendly nature, intelligence, and versatility, Labs excel as family companions, service dogs, and working retrievers.",
    care: {
      exercise:
        "High energy dogs that need at least 1 hour of exercise daily. Swimming, retrieving games, and long walks are ideal activities.",
      grooming:
        "Short, dense double coat that sheds moderately year-round and heavily during seasonal changes. Weekly brushing helps manage shedding.",
      nutrition:
        "Prone to obesity, so careful portion control is important. High-quality dog food appropriate for their age, size, and activity level.",
      health:
        "Generally healthy, but can be prone to hip and elbow dysplasia, eye disorders, and exercise-induced collapse.",
      training:
        "Highly trainable and eager to please. Positive reinforcement methods work best. Early socialization and puppy training classes are recommended.",
    },
    funFacts: [
      "Originally bred to help fishermen retrieve nets and catch from the cold waters of Newfoundland.",
      "Their water-resistant double coat and webbed feet make them excellent swimmers.",
      "They come in three colors: black, yellow (ranging from cream to fox-red), and chocolate.",
      "The breed was officially recognized by the AKC in 1917.",
      "Their exceptional sense of smell makes them valuable detection dogs for search and rescue, drug detection, and medical alert work.",
    ],
  },
  {
    id: "golden-retriever",
    name: "Golden Retriever",
    image: "/images/goldenretriver/golden-retriever-7545773_1280.jpg",
    subImage: "/images/goldenretriver/dog-6997211_1280.jpg",
    galleryImages: [
      "/images/goldenretriver/the-dog-5265671_1280.jpg",
      "/images/goldenretriver/dog-5133352_1280.jpg",
      "/images/goldenretriver/golden-retiver-3058393_1280.jpg",
      "/images/goldenretriver/dog-1061976_1280.jpg",
      "/images/goldenretriver/pexels-pixabay-38538.jpg",
      "/images/goldenretriver/dog-7719758_1280.jpg"
    ],
    category: "Sporting Dogs",
    origin: "Scotland",
    temperament: "Friendly, Intelligent, Devoted",
    lifespan: "10-12 years",
    height: "21-24 inches",
    weight: "55-75 pounds",
    description:
      "The Golden Retriever is renowned for its friendly temperament, intelligence, and beautiful golden coat. These versatile dogs excel as family companions, therapy dogs, service animals, and in various dog sports.",
    care: {
      exercise:
        "Active dogs that need at least 1 hour of exercise daily. They enjoy swimming, retrieving games, hiking, and interactive play.",
      grooming:
        "Dense, water-repellent double coat that sheds moderately year-round and heavily during seasonal changes. Regular brushing (2-3 times weekly) helps manage shedding.",
      nutrition:
        "Prone to obesity, so monitor food intake carefully. High-quality dog food appropriate for their age, size, and activity level.",
      health:
        "Generally healthy, but can be prone to hip and elbow dysplasia, certain heart conditions, and cancer. Regular veterinary check-ups are important.",
      training:
        "Highly intelligent and eager to please, making them very trainable. Positive reinforcement methods work best. Early socialization is important.",
    },
    funFacts: [
      "Developed in Scotland in the mid-19th century by crossing a yellow retriever with the now-extinct Tweed Water Spaniel.",
      "Originally bred to retrieve waterfowl and upland game birds during hunting expeditions.",
      "Their water-resistant coat and webbed feet make them excellent swimmers.",
      "Golden Retrievers consistently rank among the most popular dog breeds in many countries.",
      "They excel in obedience, agility, tracking, and as therapy and service dogs due to their intelligence and gentle nature.",
    ],
  },
  // Many more breeds would be added here...

  // Hound Dogs
  {
    id: "beagle",
    name: "Beagle",
    image: "/images/beagle/beagle-7155540_1280.jpg",
    subImage: "/images/beagle/beagle-7209563_1280.jpg",
    galleryImages: [
      "/images/beagle/beagle-5347232_1280.jpg",
      "/images/beagle/puppy-7155540_1280.jpg",
      "/images/beagle/beagle-5392662_1280.jpg",
      "/images/beagle/beagle-4168818_1280.jpg",
      "/images/beagle/beagle-5505920_1280.jpg",
      "/images/beagle/beagle-5347232_1280 (1).jpg"
    ],
    category: "Hound Dogs",
    origin: "England",
    temperament: "Friendly, Curious, Merry",
    lifespan: "12-15 years",
    height: "13-15 inches",
    weight: "20-30 pounds",
    description:
      "The Beagle is a small to medium-sized scent hound, originally bred for hunting hare. Known for their excellent sense of smell, friendly disposition, and distinctive bay, Beagles make wonderful family pets and working dogs.",
    care: {
      exercise:
        "Energetic dogs that need regular exercise to prevent boredom and weight gain. Daily walks and play sessions are essential.",
      grooming:
        "Short coat that requires minimal grooming. Weekly brushing helps remove loose hair and keeps the coat healthy.",
      nutrition:
        "Prone to obesity, so monitor food intake carefully. High-quality dog food appropriate for their age, size, and activity level.",
      health: "Generally healthy, but can be prone to ear infections, obesity, epilepsy, and certain eye conditions.",
      training:
        "Can be independent and stubborn at times. Consistent, positive reinforcement training methods work best. Early socialization is important.",
    },
    funFacts: [
      "Their exceptional sense of smell is second only to the Bloodhound among dog breeds.",
      'The name "Beagle" may come from the French word "begueule," meaning "open throat," referring to their distinctive vocalization.',
      "Beagles are used by the United States Department of Agriculture to detect food items in luggage.",
      'Snoopy from the "Peanuts" comic strip is perhaps the world\'s most famous Beagle.',
      "They have approximately 220 million scent receptors, compared to a human's mere 5 million.",
    ],
  },

  // Working Dogs
  {
    id: "siberian-husky",
    name: "Siberian Husky",
    image: "/images/husky/siberian-husky-7630275_1280.jpg",
    subImage: "/images/husky/husky-3676789_1280.jpg",
    galleryImages: [
      "/images/husky/siberian-husky-1771664_1280.jpg",
      "/images/husky/siberian-husky-7839113_1280.jpg",
      "/images/husky/husky-2443664_1280.jpg",
      "/images/husky/dogs-3977480_1280.jpg",
      "/images/husky/dog-5831803_1280.jpg",
      "/images/husky/siberian-husky-7832373_1280.jpg"
    ],
    category: "Working Dogs",
    origin: "Siberia, Russia",
    temperament: "Outgoing, Friendly, Energetic",
    lifespan: "12-14 years",
    height: "20-23.5 inches",
    weight: "35-60 pounds",
    description:
      "The Siberian Husky is a medium-sized working dog breed that originated in Northeast Asia. They were bred by the Chukchi people of Siberia for sled-pulling, guarding, and companionship. Known for their striking appearance, high energy, and endurance.",
    care: {
      exercise:
        "High energy dogs that need substantial daily exercise. Long walks, running, hiking, and dog sports like agility are ideal activities.",
      grooming:
        'Thick double coat that sheds moderately year-round and heavily during seasonal "blowing coat" periods. Regular brushing helps manage shedding.',
      nutrition:
        "Active dogs with efficient metabolism. High-quality dog food appropriate for their age, size, and activity level.",
      health: "Generally healthy, but can be prone to eye conditions, hip dysplasia, and certain genetic conditions.",
      training:
        "Intelligent but independent and sometimes stubborn. Consistent, positive reinforcement training methods work best. Early socialization is important.",
    },
    funFacts: [
      "Siberian Huskies have a thick double coat that allows them to withstand temperatures as low as -60°F (-51°C).",
      "They were used during the Nome Gold Rush and later as sled dogs in the All-Alaska Sweepstakes, a 408-mile dogsled race.",
      'Huskies became famous after the 1925 serum run to Nome (also known as the "Great Race of Mercy"), when diphtheria antitoxin was delivered by sled dog relay.',
      "They often have striking blue eyes, though they can also have brown eyes or even one of each color (heterochromia).",
      "Despite their wolf-like appearance, Siberian Huskies are actually one of the oldest dog breeds and are genetically more similar to other domestic dogs than to wolves.",
    ],
  },

  // Terrier Group
  {
    id: "jack-russell-terrier",
    name: "Jack Russell Terrier",
    image: "/images/jackrussellterrier/jack-russel-1591144_1280.jpg",
    subImage: "/images/jackrussellterrier/dog-2908662_1280.jpg",
    galleryImages: [
      "/images/jackrussellterrier/dog-6909686_1280.jpg",
      "/images/jackrussellterrier/dog-4193723_1280.jpg",
      "/images/jackrussellterrier/jack-russell-1999983_1280.jpg",
      "/images/jackrussellterrier/dog-2051220_1280.jpg",
      "/images/jackrussellterrier/animal-4112950_1280.jpg",
      "/images/jackrussellterrier/jack-2668738_1280.jpg"
    ],
    category: "Terrier Group",
    origin: "England",
    temperament: "Energetic, Fearless, Intelligent",
    lifespan: "13-16 years",
    height: "10-15 inches",
    weight: "13-17 pounds",
    description:
      "The Jack Russell Terrier is a small, energetic working terrier developed in England for fox hunting. Known for their intelligence, fearlessness, and high energy levels, they make lively and devoted companions for active owners.",
    care: {
      exercise:
        "Very high energy dogs that need substantial daily exercise. Long walks, running, playing, and dog sports are essential to prevent destructive behavior.",
      grooming:
        "Short, dense coat that requires minimal grooming. Weekly brushing and occasional baths are sufficient.",
      nutrition:
        "Active dogs with high metabolism. High-quality dog food appropriate for their age, size, and activity level.",
      health: "Generally healthy and long-lived, but can be prone to eye disorders, deafness, and patellar luxation.",
      training:
        "Highly intelligent but can be stubborn and independent. Consistent, firm but gentle training methods work best. Early socialization is important.",
    },
    funFacts: [
      "Developed by Reverend John Russell, a hunting enthusiast and parson, in the early 19th century.",
      "Originally bred to bolt foxes from their dens during hunts without harming them.",
      'Famous Jack Russells include Eddie from the TV show "Frasier" and Uggie from the film "The Artist."',
      "They excel in agility, flyball, and earthdog trials due to their intelligence and athleticism.",
      "Despite their small size, they are incredibly brave and were historically used to hunt badgers and foxes.",
    ],
  },

  // Toy Group
  {
    id: "chihuahua",
    name: "Chihuahua",
    image: "/images/chihuahua/chihuahua-172839_1280.jpg",
    subImage: "/images/chihuahua/chihuahua-1850477_1280.jpg",
    galleryImages:  [   
      "/images/chihuahua/chihuahua-papillon-7313505_1280.jpg",
      "/images/chihuahua/chihuahua-2726117_1280.jpg",
      "/images/chihuahua/chihuahua-453063_1280.jpg",
      "/images/chihuahua/chihuahua-5227940_1280.jpg",
      "/images/chihuahua/chihuahua-3700909_1280.jpg",
      "/images/chihuahua/chihuahua-563671_1280.jpg"
    ],
    category: "Toy Group",
    origin: "Mexico",
    temperament: "Charming, Graceful, Sassy",
    lifespan: "14-16 years",
    height: "5-8 inches",
    weight: "2-6 pounds",
    description:
      "The Chihuahua is the smallest dog breed in the world, named after the Mexican state of Chihuahua. Despite their tiny size, they have big personalities and are known for their loyalty, charm, and sometimes feisty temperament.",
    care: {
      exercise: "Low to moderate exercise needs. Short walks and indoor play sessions are usually sufficient.",
      grooming:
        "Comes in both smooth-coat and long-coat varieties. Smooth coats need minimal grooming, while long coats require regular brushing to prevent mats.",
      nutrition:
        "Small stomachs require small, frequent meals. High-quality dog food appropriate for their age, size, and activity level.",
      health:
        "Generally healthy, but can be prone to dental issues, patellar luxation, heart problems, and hypoglycemia.",
      training:
        "Intelligent but can be stubborn. Gentle, consistent training methods work best. Early socialization is important to prevent excessive wariness of strangers.",
    },
    funFacts: [
      "Archaeological evidence suggests the breed may date back to pre-Columbian times and the ancient Toltec civilization.",
      "They are the smallest recognized dog breed in the world.",
      "Chihuahuas have a molera, or soft spot on their skull, similar to a human baby's fontanel.",
      "They come in more colors and patterns than any other dog breed.",
      "Despite their tiny size, they make excellent watchdogs due to their alertness and loyalty.",
    ],
  },

  // Herding Dogs
  {
    id: "border-collie",
    name: "Border Collie",
    image: "/images/bordercollie/portrait-cute-border-collie-dog.jpg",
    subImage: "/images/bordercollie/closeup-shot-border-collie-field-panting-sunlight.jpg",
    galleryImages: [
      "/images/bordercollie/art-5221062_1280.jpg",
      "/images/bordercollie/ai-generated-8941198_1280.png",
      "/images/bordercollie/ai-generated-8718826_1280.jpg",
      "/images/bordercollie/beautiful-border-collie-dog-havin-fun-outsde.jpg"
    ],
    category: "Herding Dogs",
    origin: "Scotland/England Border",
    temperament: "Intelligent, Energetic, Alert",
    lifespan: "12-15 years",
    height: "18-22 inches",
    weight: "30-55 pounds",
    description:
      'The Border Collie is widely considered to be the most intelligent dog breed. Developed as a herding dog on the border of Scotland and England, they are known for their intense gaze ("eye"), remarkable work ethic, and exceptional trainability.',
    care: {
      exercise:
        "Extremely high energy dogs that need substantial daily exercise. Long walks, running, herding activities, and dog sports are essential to prevent boredom and destructive behavior.",
      grooming:
        "Medium-length double coat that sheds moderately year-round and heavily during seasonal changes. Regular brushing helps manage shedding.",
      nutrition:
        "Active dogs with high metabolism. High-quality dog food appropriate for their age, size, and activity level.",
      health:
        "Generally healthy, but can be prone to hip dysplasia, epilepsy, Collie Eye Anomaly, and certain neurological conditions.",
      training:
        "Exceptionally intelligent and highly trainable. They excel in obedience, agility, herding trials, and many other dog sports.",
    },
    funFacts: [
      "Considered by many to be the most intelligent dog breed, capable of learning a new command in as few as 5 repetitions.",
      'Originally bred to herd sheep with their intense stare or "eye" that can control the movement of livestock.',
      "A Border Collie named Chaser learned the names of over 1,000 objects, the largest vocabulary of any animal known.",
      "They excel in dog sports, with Border Collies dominating competitions in agility, flyball, and disc dog events.",
      "Despite their intelligence, they are not ideal pets for everyone as they require extensive mental and physical stimulation.",
    ],
  },

  // Non-Sporting Dogs
  {
    id: "dalmatian",
    name: "Dalmatian",
    image: "images/Dalmatian.jpeg",
    category: "Non-Sporting",
    origin: "Croatia",
    temperament: "Energetic, Playful, Loyal",
    lifespan: "11-13 years",
    height: "19-24 inches",
    weight: "45-70 pounds",
    description:
      "The Dalmatian is a distinctive spotted dog breed known for its unique black or liver spots on a white coat. Originally used as carriage dogs, they have a long history of working alongside horses and fire engines, leading to their association with firehouses.",
    care: {
      exercise:
        "High energy dogs that need substantial daily exercise. Long walks, running, and play sessions are essential.",
      grooming: "Short, dense coat that sheds constantly. Regular brushing helps manage shedding.",
      nutrition:
        "Active dogs with specific dietary needs. High-quality dog food appropriate for their age, size, and activity level.",
      health:
        "Can be prone to deafness, urinary stones, and certain skin conditions. Special attention to diet can help prevent urinary issues.",
      training:
        "Intelligent but can be independent and stubborn. Consistent, positive reinforcement training methods work best. Early socialization is important.",
    },
    funFacts: [
      "Dalmatian puppies are born completely white, with their spots developing as they grow.",
      "They have a long history as carriage dogs, running alongside horse-drawn carriages and fire engines.",
      "Their association with firehouses began in the days of horse-drawn fire engines, when they would clear the path and guard the equipment.",
      "About 30% of Dalmatians are born deaf in one or both ears due to a genetic link between their spotting pattern and hearing.",
      'The breed gained enormous popularity after the release of Disney\'s "101 Dalmatians," though this led to many irresponsible breeding practices.',
    ],
  },
  {
    id: "french-bulldog",
    name: "French Bulldog",
    image: "images/French Bulldog.jpeg",
    category: "Non-Sporting",
    origin: "France",
    temperament: "Playful, Alert, Adaptable",
    lifespan: "10-12 years",
    height: "11-13 inches",
    weight: "16-28 pounds",
    description:
      'The French Bulldog is a small breed of domestic dog with a muscular build, smooth coat, and distinctive "bat ears." Known for their affectionate nature and minimal exercise needs, they make excellent companions for city dwellers and families alike.',
    care: {
      exercise: "Low to moderate exercise needs. Short walks and play sessions are usually sufficient.",
      grooming:
        "Short, smooth coat that requires minimal grooming. Regular cleaning of facial wrinkles is important to prevent infections.",
      nutrition:
        "Prone to obesity, so careful portion control is important. High-quality dog food appropriate for their age, size, and activity level.",
      health:
        "Can be prone to breathing difficulties, spinal disorders, and heat sensitivity due to their brachycephalic (flat-faced) structure.",
      training:
        "Intelligent but can be stubborn. Consistent, positive reinforcement training methods work best. Early socialization is important.",
    },
    funFacts: [
      "Despite their name, French Bulldogs were actually developed in England and later became popular in France.",
      "They were originally bred as companions for lace workers in England, who brought the dogs with them when they moved to France during the Industrial Revolution.",
      'Their distinctive bat ears are a breed standard, though early French Bulldogs had both "rose" (folded) and "bat" (erect) ears.',
      "Due to their physical structure, most French Bulldogs cannot swim and should be closely supervised around water.",
      "They typically cannot reproduce naturally and require artificial insemination and often cesarean sections for delivery.",
    ],
  },
  {
    id: "bulldog",
    name: "Bulldog",
    image: "images/Bulldog.jpeg",
    category: "Non-Sporting",
    origin: "England",
    temperament: "Docile, Willful, Friendly",
    lifespan: "8-10 years",
    height: "14-15 inches",
    weight: "40-50 pounds",
    description:
      "The Bulldog, also known as the English Bulldog, is a medium-sized breed with a wrinkled face and a distinctive pushed-in nose. Known for their docile temperament, courage, and loyalty, they make excellent family companions despite their somewhat intimidating appearance.",
    care: {
      exercise: "Low exercise needs. Short walks and moderate play sessions are usually sufficient.",
      grooming:
        "Short, smooth coat that requires minimal brushing. Regular cleaning of facial wrinkles and skin folds is essential to prevent infections.",
      nutrition:
        "Prone to obesity, so careful portion control is important. High-quality dog food appropriate for their age, size, and activity level.",
      health:
        "Can be prone to breathing difficulties, overheating, joint problems, and skin infections due to their physical structure.",
      training:
        "Can be stubborn but generally eager to please. Consistent, positive reinforcement training methods work best. Early socialization is important.",
    },
    funFacts: [
      "Originally bred for bull-baiting, a blood sport that was popular in England until it was outlawed in 1835.",
      "After bull-baiting was banned, Bulldogs were bred to eliminate their aggressive traits, resulting in the gentler companion dog we know today.",
      "Their loose, wrinkled skin and pushed-in nose were originally developed to allow the dog to breathe while holding onto a bull's nose.",
      "Bulldogs are the official mascot of numerous universities and sports teams, including Yale University and the University of Georgia.",
      'Despite their tough appearance, they are generally gentle and great with children, earning them the nickname "nanny dog" in some circles.',
    ],
  },
  {
    id: "poodle",
    name: "Poodle",
    image: "images/poodle.jpg",
    category: "Non-Sporting",
    origin: "Germany/France",
    temperament: "Intelligent, Active, Alert",
    lifespan: "12-15 years",
    height: "Standard: over 15 inches, Miniature: 10-15 inches, Toy: under 10 inches",
    weight: "Standard: 45-70 pounds, Miniature: 15-17 pounds, Toy: 5-9 pounds",
    description:
      "The Poodle is an elegant, intelligent breed that comes in three size varieties: Standard, Miniature, and Toy. Despite their reputation as fancy show dogs, Poodles were originally developed as water retrievers. They are known for their hypoallergenic curly coat, exceptional intelligence, and versatility.",
    care: {
      exercise: "Active dogs that need regular exercise. Daily walks and play sessions are essential.",
      grooming:
        "Dense, curly coat that requires regular professional grooming every 4-6 weeks if kept in a traditional clip. Regular brushing at home prevents matting.",
      nutrition: "High-quality dog food appropriate for their age, size, and activity level.",
      health:
        "Generally healthy, but can be prone to hip dysplasia, eye disorders, epilepsy, and certain skin conditions.",
      training:
        "Exceptionally intelligent and highly trainable. They excel in obedience, agility, and many other dog sports.",
    },
    funFacts: [
      "Ranked as the second most intelligent dog breed, behind only the Border Collie.",
      'The elaborate "Continental" clip seen in show rings was originally designed for practical purposes - to protect vital organs and joints when working in cold water.',
      "Poodles are excellent swimmers, originally bred in Germany as water retrievers.",
      "Their hypoallergenic coat makes them a good choice for many people with allergies.",
      "Poodles have been popular with royalty and celebrities throughout history, from Louis XVI of France to Elvis Presley.",
    ],
  },
  {
    id: "german-shepherd",
    name: "German Shepherd",
    image: "images/german-shepherd.jpg",
    category: "Herding Dogs",
    origin: "Germany",
    temperament: "Confident, Courageous, Smart",
    lifespan: "9-13 years",
    height: "22-26 inches",
    weight: "50-90 pounds",
    description:
      "The German Shepherd is a medium to large-sized working dog that originated in Germany. Known for their intelligence, trainability, and versatility, they excel in various roles including police, military, search and rescue, and as loyal family companions.",
    care: {
      exercise:
        "High energy dogs that need substantial daily exercise. Long walks, running, and mental stimulation are essential.",
      grooming:
        "Double coat that sheds heavily year-round and especially during seasonal changes. Regular brushing helps manage shedding.",
      nutrition: "High-quality dog food appropriate for their age, size, and activity level.",
      health: "Can be prone to hip and elbow dysplasia, degenerative myelopathy, and certain digestive issues.",
      training:
        "Exceptionally intelligent and highly trainable. They excel in obedience, protection work, and many other dog activities.",
    },
    funFacts: [
      "Developed by Captain Max von Stephanitz in 1899 with the goal of creating the perfect working dog.",
      "German Shepherds were the first guide dogs for the blind.",
      "They are one of the most popular breeds for police and military work worldwide.",
      "Rin Tin Tin, a famous German Shepherd rescued from a World War I battlefield, became one of Hollywood's first canine movie stars.",
      "Their intelligence and trainability make them capable of learning and responding to over 100 different commands.",
    ],
  },
  {
    id: "rottweiler",
    name: "Rottweiler",
    image: "images/rottweiler.jpg",
    category: "Working Dogs",
    origin: "Germany",
    temperament: "Loyal, Confident, Courageous",
    lifespan: "8-10 years",
    height: "22-27 inches",
    weight: "80-135 pounds",
    description:
      "The Rottweiler is a robust working breed of great strength descended from the mastiffs of the Roman legions. Known for their loyalty, intelligence, and protective nature, they excel as police dogs, service animals, and family guardians when properly trained and socialized.",
    care: {
      exercise: "Moderate to high energy dogs that need regular exercise. Daily walks and play sessions are essential.",
      grooming: "Short, dense coat that sheds moderately. Weekly brushing helps manage shedding.",
      nutrition:
        "Prone to obesity, so careful portion control is important. High-quality dog food appropriate for their age, size, and activity level.",
      health: "Can be prone to hip and elbow dysplasia, heart conditions, and certain cancers.",
      training:
        "Intelligent but can be stubborn. Consistent, firm but gentle training methods work best. Early socialization is crucial.",
    },
    funFacts: [
      "Named after the town of Rottweil in Germany, where they were used to drive cattle to market and pull carts for butchers.",
      "Roman legions used ancestors of the Rottweiler as herding and guard dogs as they traveled across Europe.",
      "Despite their imposing appearance, well-trained Rottweilers are known for their calm, confident, and courageous temperament.",
      "They excel in various dog sports including obedience, tracking, and protection work.",
      "Rottweilers have a natural instinct to protect their families and can be wary of strangers, making early socialization essential.",
    ],
  },
  {
    id: "corgi",
    name: "Pembroke Welsh Corgi",
    image: "images/corgi.jpg",
    category: "Herding Dogs",
    origin: "Wales",
    temperament: "Affectionate, Smart, Alert",
    lifespan: "12-13 years",
    height: "10-12 inches",
    weight: "24-30 pounds",
    description: "The Pembroke Welsh Corgi is a small, sturdy herding dog known for its short legs and big personality.",
    care: {
      exercise: "Needs daily walks and playtime.",
      grooming: "Brush weekly; sheds heavily.",
      nutrition: "Prone to obesity; monitor food intake.",
      health: "Watch for hip dysplasia and back issues.",
      training: "Eager to please and quick to learn.",
    },
    funFacts: [
      "Famous as the preferred breed of Queen Elizabeth II.",
      "Corgis have a natural herding instinct."
    ],
  },
  {
    id: "samoyed",
    name: "Samoyed",
    image: "images/samoyed.jpg",
    category: "Working Dogs",
    origin: "Russia",
    temperament: "Friendly, Gentle, Adaptable",
    lifespan: "12-14 years",
    height: "19-24 inches",
    weight: "35-65 pounds",
    description: "The Samoyed is a fluffy, white working dog known for its 'Sammy smile' and friendly nature.",
    care: {
      exercise: "Needs lots of exercise and play.",
      grooming: "Heavy shedder; brush frequently.",
      nutrition: "Feed high-quality dog food.",
      health: "Prone to hip dysplasia and some eye issues.",
      training: "Intelligent and eager to please.",
    },
    funFacts: [
      "Samoyeds were bred to herd reindeer and pull sleds.",
      "Their upturned mouth corners prevent drooling and icicles."
    ],
  },
  {
    id: "akita",
    name: "Akita",
    image: "images/akita.jpg",
    category: "Working Dogs",
    origin: "Japan",
    temperament: "Courageous, Dignified, Loyal",
    lifespan: "10-13 years",
    height: "24-28 inches",
    weight: "70-130 pounds",
    description: "The Akita is a large, powerful dog with a noble and intimidating presence.",
    care: {
      exercise: "Needs daily exercise.",
      grooming: "Brush weekly; sheds seasonally.",
      nutrition: "Feed high-quality, protein-rich food.",
      health: "Prone to hip dysplasia and autoimmune disorders.",
      training: "Needs firm, consistent training.",
    },
    funFacts: [
      "Akitas are a symbol of good health in Japan.",
      "Hachiko, the loyal Akita, is a national hero in Japan."
    ],
  },
  {
    id: "shih-tzu",
    name: "Shih Tzu",
    image: "images/shih-tzu.jpg",
    category: "Toy Group",
    origin: "China",
    temperament: "Outgoing, Affectionate, Playful",
    lifespan: "10-16 years",
    height: "9-10.5 inches",
    weight: "9-16 pounds",
    description: "The Shih Tzu is a small, sturdy dog with a luxurious coat and a sweet personality.",
    care: {
      exercise: "Short walks and playtime.",
      grooming: "Daily brushing required.",
      nutrition: "Feed small, frequent meals.",
      health: "Watch for breathing and eye issues.",
      training: "Responds well to positive reinforcement.",
    },
    funFacts: [
      "Shih Tzu means 'lion dog' in Mandarin.",
      "They were bred as royal lap dogs in China."
    ],
  },
  {
    id: "doberman",
    name: "Doberman Pinscher",
    image: "images/doberman.jpg",
    category: "Working Dogs",
    origin: "Germany",
    temperament: "Alert, Fearless, Loyal",
    lifespan: "10-12 years",
    height: "24-28 inches",
    weight: "60-100 pounds",
    description: "The Doberman Pinscher is a sleek, powerful dog known for its loyalty and intelligence.",
    care: {
      exercise: "Needs vigorous daily exercise.",
      grooming: "Minimal grooming required.",
      nutrition: "Feed high-protein diet.",
      health: "Prone to heart and hip issues.",
      training: "Highly trainable and eager to work.",
    },
    funFacts: [
      "Developed by a German tax collector for protection.",
      "Dobermans are used in police and military work."
    ],
  },
  {
    id: "cavalier-king-charles-spaniel",
    name: "Cavalier King Charles Spaniel",
    image: "images/cavalier-king-charles.jpg",
    category: "Toy Group",
    origin: "England",
    temperament: "Affectionate, Gentle, Graceful",
    lifespan: "12-15 years",
    height: "12-13 inches",
    weight: "13-18 pounds",
    description: "A small, elegant toy spaniel with a sweet, gentle nature.",
    care: {
      exercise: "Enjoys walks and playtime.",
      grooming: "Brush several times a week.",
      nutrition: "Feed high-quality dog food.",
      health: "Prone to heart and eye issues.",
      training: "Eager to please and easy to train.",
    },
    funFacts: [
      "Named after King Charles II of England.",
      "Known for their expressive, soulful eyes."
    ],
  },
  {
    id: "great-dane",
    name: "Great Dane",
    image: "images/great-dane.jpg",
    category: "Working Dogs",
    origin: "Germany",
    temperament: "Friendly, Patient, Dependable",
    lifespan: "7-10 years",
    height: "28-34 inches",
    weight: "110-175 pounds",
    description: "The Great Dane is a giant breed known as the 'gentle giant' of the dog world.",
    care: {
      exercise: "Needs daily walks and space to stretch.",
      grooming: "Minimal grooming required.",
      nutrition: "Feed large-breed dog food.",
      health: "Prone to bloat and joint issues.",
      training: "Gentle, consistent training is best.",
    },
    funFacts: [
      "Great Danes are one of the tallest dog breeds.",
      "Scooby-Doo is a famous Great Dane."
    ],
  },
  {
    id: "boston-terrier",
    name: "Boston Terrier",
    image: "images/boston-terrier.jpg",
    category: "Non-Sporting",
    origin: "United States",
    temperament: "Friendly, Bright, Amusing",
    lifespan: "11-13 years",
    height: "15-17 inches",
    weight: "12-25 pounds",
    description: "A small, tuxedo-coated dog with a lively personality.",
    care: {
      exercise: "Enjoys play and short walks.",
      grooming: "Minimal grooming required.",
      nutrition: "Feed high-quality dog food.",
      health: "Watch for breathing issues.",
      training: "Quick learners and eager to please.",
    },
    funFacts: [
      "Known as the 'American Gentleman' for their tuxedo markings.",
      "Boston Terriers are the state dog of Massachusetts."
    ],
  },
  {
    id: "bernese-mountain-dog",
    name: "Bernese Mountain Dog",
    image: "images/bernese-mountain-dog.jpg",
    category: "Working Dogs",
    origin: "Switzerland",
    temperament: "Good-Natured, Calm, Strong",
    lifespan: "7-10 years",
    height: "23-28 inches",
    weight: "70-115 pounds",
    description: "A large, tri-colored working dog from the Swiss Alps.",
    care: {
      exercise: "Needs daily exercise and space.",
      grooming: "Brush several times a week.",
      nutrition: "Feed high-quality, large-breed food.",
      health: "Prone to cancer and joint issues.",
      training: "Gentle, positive training works best.",
    },
    funFacts: [
      "Used for drafting and driving cattle in Switzerland.",
      "Known for their beautiful tri-color coat."
    ],
  },
  {
    id: "bichon-frise",
    name: "Bichon Frise",
    image: "images/bichon-frise.jpg",
    category: "Non-Sporting",
    origin: "France/Spain",
    temperament: "Playful, Curious, Peppy",
    lifespan: "12-15 years",
    height: "9.5-11.5 inches",
    weight: "12-18 pounds",
    description: "A small, cheerful dog with a curly white coat.",
    care: {
      exercise: "Enjoys play and short walks.",
      grooming: "Requires regular grooming.",
      nutrition: "Feed high-quality dog food.",
      health: "Watch for allergies and dental issues.",
      training: "Responds well to positive reinforcement.",
    },
    funFacts: [
      "Bichons were popular with European royalty.",
      "Their name means 'curly lap dog' in French."
    ],
  },
  {
    id: "sheltie",
    name: "Shetland Sheepdog",
    image: "images/sheltie.jpg",
    category: "Herding Dogs",
    origin: "Scotland",
    temperament: "Playful, Energetic, Bright",
    lifespan: "12-14 years",
    height: "13-16 inches",
    weight: "15-25 pounds",
    description: "A small, agile herding dog with a long, beautiful coat.",
    care: {
      exercise: "Needs daily exercise and mental stimulation.",
      grooming: "Brush several times a week.",
      nutrition: "Feed high-quality dog food.",
      health: "Prone to eye and thyroid issues.",
      training: "Highly trainable and eager to please.",
    },
    funFacts: [
      "Shelties are often mistaken for small Collies.",
      "They excel in agility and obedience competitions."
    ],
  },
  {
    id: "whippet",
    name: "Whippet",
    image: "images/whippet.jpg",
    category: "Hound Dogs",
    origin: "England",
    temperament: "Gentle, Friendly, Quiet",
    lifespan: "12-15 years",
    height: "18-22 inches",
    weight: "25-40 pounds",
    description: "A sleek, athletic sighthound known for its speed and grace.",
    care: {
      exercise: "Needs daily runs and play.",
      grooming: "Minimal grooming required.",
      nutrition: "Feed high-quality dog food.",
      health: "Generally healthy; watch for heart issues.",
      training: "Sensitive and responds to gentle training.",
    },
    funFacts: [
      "Whippets can reach speeds of up to 35 mph.",
      "Nicknamed the 'poor man's racehorse.'"
    ],
  },
  {
    id: "newfoundland",
    name: "Newfoundland",
    image: "images/newfoundland.jpg",
    category: "Working Dogs",
    origin: "Canada",
    temperament: "Sweet-Natured, Gentle, Patient",
    lifespan: "9-10 years",
    height: "26-28 inches",
    weight: "100-150 pounds",
    description: "A giant, gentle dog bred for water rescue.",
    care: {
      exercise: "Needs daily walks and swimming.",
      grooming: "Brush several times a week.",
      nutrition: "Feed large-breed dog food.",
      health: "Prone to hip dysplasia and heart issues.",
      training: "Gentle, positive training is best.",
    },
    funFacts: [
      "Newfoundlands are excellent swimmers.",
      "They have webbed feet for swimming."
    ],
  },
  {
    id: "basenji",
    name: "Basenji",
    image: "images/basenji.jpg",
    category: "Hound Dogs",
    origin: "Central Africa",
    temperament: "Independent, Smart, Poised",
    lifespan: "13-14 years",
    height: "16-17 inches",
    weight: "22-24 pounds",
    description: "A small, elegant hound known as the 'barkless dog.'",
    care: {
      exercise: "Needs daily exercise.",
      grooming: "Minimal grooming required.",
      nutrition: "Feed high-quality dog food.",
      health: "Prone to kidney and eye issues.",
      training: "Independent; needs patient training.",
    },
    funFacts: [
      "Basenjis yodel instead of barking.",
      "They are one of the oldest dog breeds."
    ],
  },
  {
    id: "alaskan-malamute",
    name: "Alaskan Malamute",
    image: "images/alaskan-malamute.jpg",
    category: "Working Dogs",
    origin: "Alaska, USA",
    temperament: "Affectionate, Loyal, Playful",
    lifespan: "10-14 years",
    height: "23-25 inches",
    weight: "75-85 pounds",
    description: "A powerful, heavy-duty sled dog from Alaska.",
    care: {
      exercise: "Needs lots of exercise and play.",
      grooming: "Brush several times a week.",
      nutrition: "Feed high-quality, high-protein food.",
      health: "Prone to hip dysplasia and bloat.",
      training: "Intelligent but independent.",
    },
    funFacts: [
      "Malamutes were bred for strength and endurance.",
      "They are one of the oldest Arctic sled dogs."
    ],
  },
  {
    id: "australian-cattle-dog",
    name: "Australian Cattle Dog",
    image: "images/australian-cattle-dog.jpg",
    category: "Herding Dogs",
    origin: "Australia",
    temperament: "Alert, Curious, Pleasant",
    lifespan: "12-16 years",
    height: "17-20 inches",
    weight: "35-50 pounds",
    description: "A tough, intelligent herding dog bred for working cattle.",
    care: {
      exercise: "Needs vigorous daily exercise.",
      grooming: "Minimal grooming required.",
      nutrition: "Feed high-quality dog food.",
      health: "Prone to deafness and hip issues.",
      training: "Highly trainable and energetic.",
    },
    funFacts: [
      "Also known as the Blue Heeler or Queensland Heeler.",
      "They are known for their stamina and intelligence."
    ],
  },
  {
    id: "papillon",
    name: "Papillon",
    image: "images/papillon.jpg",
    category: "Toy Group",
    origin: "France/Belgium",
    temperament: "Friendly, Alert, Happy",
    lifespan: "14-16 years",
    height: "8-11 inches",
    weight: "5-10 pounds",
    description: "A small, elegant toy dog with butterfly-like ears.",
    care: {
      exercise: "Enjoys play and short walks.",
      grooming: "Brush several times a week.",
      nutrition: "Feed high-quality dog food.",
      health: "Generally healthy; watch for dental issues.",
      training: "Very intelligent and easy to train.",
    },
    funFacts: [
      "Papillon means 'butterfly' in French.",
      "They are one of the oldest toy breeds in Europe."
    ],
  },
  {
    id: "saint-bernard",
    name: "Saint Bernard",
    image: "images/saint-bernard.jpg",
    category: "Working Dogs",
    origin: "Switzerland",
    temperament: "Gentle, Friendly, Calm",
    lifespan: "8-10 years",
    height: "26-30 inches",
    weight: "120-180 pounds",
    description: "A giant, gentle dog famous for alpine rescues.",
    care: {
      exercise: "Needs daily walks and space.",
      grooming: "Brush several times a week.",
      nutrition: "Feed large-breed dog food.",
      health: "Prone to hip dysplasia and bloat.",
      training: "Gentle, positive training is best.",
    },
    funFacts: [
      "Saint Bernards were bred for mountain rescue.",
      "They are known for their size and strength."
    ],
  },
  {
    id: "cane-corso",
    name: "Cane Corso",
    image: "images/cane-corso.jpg",
    category: "Working Dogs",
    origin: "Italy",
    temperament: "Affectionate, Intelligent, Majestic",
    lifespan: "9-12 years",
    height: "23.5-27.5 inches",
    weight: "90-120 pounds",
    description: "A large, muscular Italian mastiff breed.",
    care: {
      exercise: "Needs daily exercise and training.",
      grooming: "Minimal grooming required.",
      nutrition: "Feed high-quality, high-protein food.",
      health: "Prone to hip dysplasia and bloat.",
      training: "Needs firm, consistent training.",
    },
    funFacts: [
      "Cane Corsos were used as guard dogs and hunters.",
      "Their name means 'bodyguard dog' in Italian."
    ],
  },
  {
    id: "irish-setter",
    name: "Irish Setter",
    image: "images/irish-setter.jpg",
    category: "Sporting Dogs",
    origin: "Ireland",
    temperament: "Outgoing, Sweet-Natured, Active",
    lifespan: "12-15 years",
    height: "25-27 inches",
    weight: "60-70 pounds",
    description: "A beautiful, energetic sporting dog with a red coat.",
    care: {
      exercise: "Needs lots of exercise and play.",
      grooming: "Brush several times a week.",
      nutrition: "Feed high-quality dog food.",
      health: "Prone to bloat and hip issues.",
      training: "Responds well to positive training.",
    },
    funFacts: [
      "Irish Setters are known for their striking red coats.",
      "They excel in hunting and field trials."
    ],
  },
  {
    id: "weimaraner",
    name: "Weimaraner",
    image: "images/weimaraner.jpg",
    category: "Sporting Dogs",
    origin: "Germany",
    temperament: "Friendly, Fearless, Obedient",
    lifespan: "10-13 years",
    height: "23-27 inches",
    weight: "55-90 pounds",
    description: "A sleek, athletic sporting dog with a silver-gray coat.",
    care: {
      exercise: "Needs vigorous daily exercise.",
      grooming: "Minimal grooming required.",
      nutrition: "Feed high-quality dog food.",
      health: "Prone to bloat and hip issues.",
      training: "Highly trainable and energetic.",
    },
    funFacts: [
      "Known as the 'Gray Ghost' for their coat color.",
      "Weimaraners excel in hunting and agility."
    ],
  },
  {
    id: "norwegian-elkhound",
    name: "Norwegian Elkhound",
    image: "images/norwegian-elkhound.jpg",
    category: "Hound Dogs",
    origin: "Norway",
    temperament: "Confident, Friendly, Dependable",
    lifespan: "12-15 years",
    height: "19.5-20.5 inches",
    weight: "48-55 pounds",
    description: "A hardy, spitz-type hound bred for hunting large game in Norway.",
    care: {
      exercise: "Needs daily exercise and mental stimulation.",
      grooming: "Brush several times a week; sheds heavily.",
      nutrition: "Feed high-quality dog food.",
      health: "Generally healthy; watch for hip dysplasia.",
      training: "Intelligent and eager to please.",
    },
    funFacts: [
      "The national dog of Norway.",
      "Known for their wolf-like appearance."
    ],
  },
  {
    id: "saluki",
    name: "Saluki",
    image: "images/saluki.jpg",
    category: "Hound Dogs",
    origin: "Middle East",
    temperament: "Gentle, Dignified, Independent",
    lifespan: "12-14 years",
    height: "23-28 inches",
    weight: "40-65 pounds",
    description: "An ancient sighthound known for its grace and speed.",
    care: {
      exercise: "Needs daily runs and play.",
      grooming: "Minimal grooming required.",
      nutrition: "Feed high-quality dog food.",
      health: "Generally healthy; watch for heart issues.",
      training: "Sensitive and responds to gentle training.",
    },
    funFacts: [
      "One of the oldest known dog breeds.",
      "Salukis were favored by Egyptian pharaohs."
    ],
  },
  {
    id: "afghan-hound",
    name: "Afghan Hound",
    image: "images/afghan-hound.jpg",
    category: "Hound Dogs",
    origin: "Afghanistan",
    temperament: "Dignified, Independent, Sweet",
    lifespan: "12-15 years",
    height: "25-27 inches",
    weight: "50-60 pounds",
    description: "A glamorous sighthound with a long, flowing coat.",
    care: {
      exercise: "Needs daily exercise and play.",
      grooming: "Requires regular grooming and brushing.",
      nutrition: "Feed high-quality dog food.",
      health: "Generally healthy; watch for hip dysplasia.",
      training: "Independent; needs patient training.",
    },
    funFacts: [
      "Known for their elegant appearance and speed.",
      "Afghan Hounds are one of the oldest dog breeds."
    ],
  },
  {
    id: "basset-hound",
    name: "Basset Hound",
    image: "images/basset-hound.jpg",
    category: "Hound Dogs",
    origin: "France",
    temperament: "Charming, Patient, Stubborn",
    lifespan: "12-13 years",
    height: "14 inches",
    weight: "40-65 pounds",
    description: "A short-legged scent hound with a keen sense of smell.",
    care: {
      exercise: "Needs daily walks and play.",
      grooming: "Brush weekly; clean ears regularly.",
      nutrition: "Prone to obesity; monitor food intake.",
      health: "Watch for ear and back issues.",
      training: "Can be stubborn; use positive reinforcement.",
    },
    funFacts: [
      "Basset Hounds have one of the best noses in the dog world.",
      "Their long ears help sweep scents toward their nose."
    ],
  },
  {
    id: "bloodhound",
    name: "Bloodhound",
    image: "images/bloodhound.jpg",
    category: "Hound Dogs",
    origin: "France/Belgium",
    temperament: "Affectionate, Stubborn, Gentle",
    lifespan: "10-12 years",
    height: "23-27 inches",
    weight: "80-110 pounds",
    description: "A large scent hound famous for its tracking ability.",
    care: {
      exercise: "Needs daily walks and play.",
      grooming: "Brush weekly; clean ears regularly.",
      nutrition: "Feed high-quality dog food.",
      health: "Watch for ear and skin issues.",
      training: "Can be stubborn; use positive reinforcement.",
    },
    funFacts: [
      "Bloodhounds have the best sense of smell of any dog.",
      "Used by police for tracking missing persons."
    ],
  },
  {
    id: "english-setter",
    name: "English Setter",
    image: "images/english-setter.jpg",
    category: "Sporting Dogs",
    origin: "England",
    temperament: "Gentle, Friendly, Energetic",
    lifespan: "12-15 years",
    height: "23-27 inches",
    weight: "45-80 pounds",
    description: "A graceful, elegant sporting dog with a speckled coat.",
    care: {
      exercise: "Needs daily exercise and play.",
      grooming: "Brush several times a week.",
      nutrition: "Feed high-quality dog food.",
      health: "Generally healthy; watch for hip dysplasia.",
      training: "Eager to please and easy to train.",
    },
    funFacts: [
      "English Setters are known for their 'belton' speckled coat.",
      "They are gentle and affectionate family dogs."
    ],
  },
  {
    id: "gordon-setter",
    name: "Gordon Setter",
    image: "images/gordon-setter.jpg",
    category: "Sporting Dogs",
    origin: "Scotland",
    temperament: "Loyal, Alert, Confident",
    lifespan: "10-12 years",
    height: "23-27 inches",
    weight: "45-80 pounds",
    description: "A large, black-and-tan setter bred for hunting.",
    care: {
      exercise: "Needs daily exercise and play.",
      grooming: "Brush several times a week.",
      nutrition: "Feed high-quality dog food.",
      health: "Generally healthy; watch for hip dysplasia.",
      training: "Eager to please and easy to train.",
    },
    funFacts: [
      "Gordon Setters are the largest of the setter breeds.",
      "They are known for their stamina and loyalty."
    ],
  },
  {
    id: "irish-wolfhound",
    name: "Irish Wolfhound",
    image: "images/irish-wolfhound.jpg",
    category: "Hound Dogs",
    origin: "Ireland",
    temperament: "Gentle, Dignified, Courageous",
    lifespan: "6-8 years",
    height: "30-35 inches",
    weight: "105-180 pounds",
    description: "The tallest of all dog breeds, originally bred to hunt wolves.",
    care: {
      exercise: "Needs daily walks and space to stretch.",
      grooming: "Brush weekly; minimal grooming required.",
      nutrition: "Feed large-breed dog food.",
      health: "Prone to heart and joint issues.",
      training: "Gentle, positive training is best.",
    },
    funFacts: [
      "Irish Wolfhounds are the tallest dog breed.",
      "They were used in battle and for hunting wolves."
    ],
  },
  {
    id: "komondor",
    name: "Komondor",
    image: "images/komondor.jpg",
    category: "Working Dogs",
    origin: "Hungary",
    temperament: "Loyal, Dignified, Brave",
    lifespan: "10-12 years",
    height: "25.5-27.5 inches",
    weight: "80-100 pounds",
    description: "A large Hungarian flock guardian with a distinctive corded coat.",
    care: {
      exercise: "Needs daily walks and space.",
      grooming: "Requires special care for corded coat.",
      nutrition: "Feed high-quality dog food.",
      health: "Generally healthy; watch for hip dysplasia.",
      training: "Independent; needs patient training.",
    },
    funFacts: [
      "Komondors are known as 'mop dogs' for their corded coats.",
      "They are excellent livestock guardians."
    ],
  },
  {
    id: "kuvasz",
    name: "Kuvasz",
    image: "images/kuvasz.jpg",
    category: "Working Dogs",
    origin: "Hungary",
    temperament: "Loyal, Fearless, Patient",
    lifespan: "10-12 years",
    height: "26-30 inches",
    weight: "70-115 pounds",
    description: "A large, white flock guardian from Hungary.",
    care: {
      exercise: "Needs daily walks and space.",
      grooming: "Brush several times a week.",
      nutrition: "Feed high-quality dog food.",
      health: "Generally healthy; watch for hip dysplasia.",
      training: "Independent; needs patient training.",
    },
    funFacts: [
      "Kuvasz dogs have been used as royal guard dogs.",
      "They are known for their protective instincts."
    ],
  },
  {
    id: "leonberger",
    name: "Leonberger",
    image: "images/leonberger.jpg",
    category: "Working Dogs",
    origin: "Germany",
    temperament: "Gentle, Playful, Friendly",
    lifespan: "8-9 years",
    height: "25.5-31.5 inches",
    weight: "90-170 pounds",
    description: "A giant, gentle working dog with a lion-like mane.",
    care: {
      exercise: "Needs daily walks and play.",
      grooming: "Brush several times a week.",
      nutrition: "Feed large-breed dog food.",
      health: "Prone to hip dysplasia and bloat.",
      training: "Gentle, positive training is best.",
    },
    funFacts: [
      "Leonbergers were bred to resemble lions.",
      "They are excellent swimmers and rescue dogs."
    ],
  },
  {
    id: "norfolk-terrier",
    name: "Norfolk Terrier",
    image: "images/norfolk-terrier.jpg",
    category: "Terrier Group",
    origin: "England",
    temperament: "Alert, Fearless, Affectionate",
    lifespan: "12-15 years",
    height: "9-10 inches",
    weight: "11-12 pounds",
    description: "A small, sturdy terrier with a wiry coat.",
    care: {
      exercise: "Needs daily walks and play.",
      grooming: "Brush weekly; hand-strip coat occasionally.",
      nutrition: "Feed high-quality dog food.",
      health: "Generally healthy; watch for hip dysplasia.",
      training: "Eager to please and easy to train.",
    },
    funFacts: [
      "Norfolk Terriers are one of the smallest working terriers.",
      "They are known for their friendly nature."
    ],
  },
  {
    id: "norwich-terrier",
    name: "Norwich Terrier",
    image: "images/norwich-terrier.jpg",
    category: "Terrier Group",
    origin: "England",
    temperament: "Affectionate, Energetic, Alert",
    lifespan: "12-15 years",
    height: "9-10 inches",
    weight: "11-12 pounds",
    description: "A small, energetic terrier with prick ears.",
    care: {
      exercise: "Needs daily walks and play.",
      grooming: "Brush weekly; hand-strip coat occasionally.",
      nutrition: "Feed high-quality dog food.",
      health: "Generally healthy; watch for hip dysplasia.",
      training: "Eager to please and easy to train.",
    },
    funFacts: [
      "Norwich Terriers are closely related to Norfolk Terriers.",
      "They are known for their lively personality."
    ],
  },
  {
    id: "otterhound",
    name: "Otterhound",
    image: "images/otterhound.jpg",
    category: "Hound Dogs",
    origin: "England",
    temperament: "Even-Tempered, Amiable, Boisterous",
    lifespan: "10-13 years",
    height: "24-27 inches",
    weight: "80-115 pounds",
    description: "A large, rough-coated scent hound bred for otter hunting.",
    care: {
      exercise: "Needs daily walks and play.",
      grooming: "Brush several times a week.",
      nutrition: "Feed high-quality dog food.",
      health: "Generally healthy; watch for hip dysplasia.",
      training: "Gentle, positive training is best.",
    },
    funFacts: [
      "Otterhounds are excellent swimmers.",
      "They have webbed feet for swimming."
    ],
  },
  {
    id: "pekingese",
    name: "Pekingese",
    image: "images/pekingese.jpg",
    category: "Toy Group",
    origin: "China",
    temperament: "Affectionate, Loyal, Regal",
    lifespan: "12-14 years",
    height: "6-9 inches",
    weight: "7-14 pounds",
    description: "A small, regal toy dog with a long, flowing coat.",
    care: {
      exercise: "Short walks and playtime.",
      grooming: "Requires regular grooming and brushing.",
      nutrition: "Feed high-quality dog food.",
      health: "Watch for breathing and eye issues.",
      training: "Responds well to positive reinforcement.",
    },
    funFacts: [
      "Pekingese were bred as royal lap dogs in China.",
      "They are known for their lion-like appearance."
    ],
  },
  {
    id: "pharaoh-hound",
    name: "Pharaoh Hound",
    image: "images/pharaoh-hound.jpg",
    category: "Hound Dogs",
    origin: "Malta",
    temperament: "Affectionate, Playful, Intelligent",
    lifespan: "12-14 years",
    height: "21-25 inches",
    weight: "45-55 pounds",
    description: "A sleek, athletic hound with a reddish coat.",
    care: {
      exercise: "Needs daily runs and play.",
      grooming: "Minimal grooming required.",
      nutrition: "Feed high-quality dog food.",
      health: "Generally healthy; watch for allergies.",
      training: "Sensitive and responds to gentle training.",
    },
    funFacts: [
      "Pharaoh Hounds blush when excited.",
      "They are the national dog of Malta."
    ],
  },
  {
    id: "plott-hound",
    name: "Plott Hound",
    image: "images/plott-hound.jpg",
    category: "Hound Dogs",
    origin: "United States",
    temperament: "Loyal, Intelligent, Alert",
    lifespan: "12-14 years",
    height: "20-25 inches",
    weight: "40-60 pounds",
    description: "A powerful scent hound bred for hunting big game.",
    care: {
      exercise: "Needs daily exercise and play.",
      grooming: "Brush weekly; minimal grooming required.",
      nutrition: "Feed high-quality dog food.",
      health: "Generally healthy; watch for hip dysplasia.",
      training: "Eager to please and easy to train.",
    },
    funFacts: [
      "The Plott Hound is the state dog of North Carolina.",
      "They are known for their brindle coats."
    ],
  },
  {
    id: "pointer",
    name: "Pointer",
    image: "images/pointer.jpg",
    category: "Sporting Dogs",
    origin: "England",
    temperament: "Even-Tempered, Alert, Hardworking",
    lifespan: "12-17 years",
    height: "23-28 inches",
    weight: "45-75 pounds",
    description: "A versatile sporting dog known for its pointing stance.",
    care: {
      exercise: "Needs vigorous daily exercise.",
      grooming: "Minimal grooming required.",
      nutrition: "Feed high-quality dog food.",
      health: "Generally healthy; watch for hip dysplasia.",
      training: "Highly trainable and energetic.",
    },
    funFacts: [
      "Pointers are named for their instinct to point at game.",
      "They are excellent hunting companions."
    ],
  },
  {
    id: "puli",
    name: "Puli",
    image: "images/puli.jpg",
    category: "Herding Dogs",
    origin: "Hungary",
    temperament: "Energetic, Agile, Loyal",
    lifespan: "10-15 years",
    height: "16-17 inches",
    weight: "25-35 pounds",
    description: "A small Hungarian herding dog with a corded coat.",
    care: {
      exercise: "Needs daily exercise and play.",
      grooming: "Requires special care for corded coat.",
      nutrition: "Feed high-quality dog food.",
      health: "Generally healthy; watch for hip dysplasia.",
      training: "Highly trainable and energetic.",
    },
    funFacts: [
      "Pulis are known as 'mop dogs' for their corded coats.",
      "They are agile and excel in dog sports."
    ],
  },
  {
    id: "redbone-coonhound",
    name: "Redbone Coonhound",
    image: "images/redbone-coonhound.jpg",
    category: "Hound Dogs",
    origin: "United States",
    temperament: "Affectionate, Energetic, Even-Tempered",
    lifespan: "12-15 years",
    height: "21-27 inches",
    weight: "45-70 pounds",
    description: "A sleek, red-coated hound bred for raccoon hunting.",
    care: {
      exercise: "Needs daily exercise and play.",
      grooming: "Brush weekly; minimal grooming required.",
      nutrition: "Feed high-quality dog food.",
      health: "Generally healthy; watch for hip dysplasia.",
      training: "Eager to please and easy to train.",
    },
    funFacts: [
      "Redbone Coonhounds are known for their musical bay.",
      "They are excellent swimmers."
    ],
  },
  {
    id: "lhasa-apso",
    name: "Lhasa Apso",
    image: "images/lhasa-apso.jpg",
    category: "Non-Sporting",
    origin: "Tibet",
    temperament: "Confident, Smart, Comical",
    lifespan: "12-15 years",
    height: "10-11 inches",
    weight: "12-18 pounds",
    description: "The Lhasa Apso is a small, sturdy dog with a long, flowing coat, originally bred as a sentinel in Tibetan monasteries. Known for their keen intelligence and independent spirit, they make loyal and entertaining companions.",
    care: {
      exercise: "Needs daily walks and playtime.",
      grooming: "Requires regular brushing and grooming to prevent mats.",
      nutrition: "Feed high-quality dog food appropriate for their size and age.",
      health: "Generally healthy, but can be prone to eye issues and hip dysplasia.",
      training: "Intelligent but independent; responds best to positive reinforcement.",
    },
    funFacts: [
      "Lhasa Apsos were bred to guard Tibetan monasteries.",
      "Their name comes from the sacred city of Lhasa in Tibet."
    ],
  },
]
