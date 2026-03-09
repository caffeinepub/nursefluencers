import Array "mo:core/Array";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Initialize the access control system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Type
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Application-specific types
  module Platform {
    public func compare(p1 : Platform, p2 : Platform) : Order.Order {
      Text.compare(p1.name, p2.name);
    };
  };

  type Platform = {
    name : Text;
    url : Text;
    followerCount : Nat;
  };

  module NurseCreator {
    public func compare(a : NurseCreator, b : NurseCreator) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  type NurseCreator = {
    id : Nat;
    name : Text;
    credentials : Text;
    specialty : Text;
    bio : Text;
    photoUrl : Text;
    platforms : [Platform];
    openToCollaborations : Bool;
    submittedAt : Int;
  };

  let creatorsStore = Map.empty<Nat, NurseCreator>();
  var nextId = 1;
  var isSeeded = false;

  // Helper for seeded creators
  func createSeedCreator(name : Text, credentials : Text, specialty : Text, bio : Text, photoUrl : Text, platforms : [Platform], openToCollaborations : Bool) : NurseCreator {
    let creator : NurseCreator = {
      id = nextId;
      name;
      credentials;
      specialty;
      bio;
      photoUrl;
      platforms;
      openToCollaborations;
      submittedAt = Time.now();
    };
    creatorsStore.add(nextId, creator);
    nextId += 1;
    creator;
  };

  // Initialize with seed data - admin only
  public shared ({ caller }) func seedData() : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can seed data");
    };

    if (isSeeded) { return };

    // ICU influencer
    let icuPlatforms = [
      { name = "TikTok"; url = "https://tiktok.com/nurse.icu"; followerCount = 82000 },
      { name = "Instagram"; url = "https://instagram.com/nursinglife.icu"; followerCount = 27100 },
    ];
    ignore createSeedCreator("Sarah Martinez", "RN, CCRN", "ICU", "Critical care nurse and educator sharing everyday tips for new nurses with a focus on ICU best practices.", "https://nursefluencers.com/photos/sarah.jpg", icuPlatforms, true);

    // Pediatric creator
    let pedsPlatforms = [
      { name = "YouTube"; url = "https://youtube.com/pedsnurseTV"; followerCount = 83500 },
      { name = "Instagram"; url = "https://instagram.com/peds_nurse_sam"; followerCount = 18500 },
      { name = "Podcast"; url = "https://podcasts.com/pedsnursepodcast"; followerCount = 6200 },
    ];
    ignore createSeedCreator("Samantha Lee", "BSN, CPN", "Pediatrics", "Pediatric nurse practitioner specializing in child health education for parents and new nurses in peds settings.", "https://nursefluencers.com/photos/sam.jpg", pedsPlatforms, false);

    // ER nurse
    let erPlatforms = [
      { name = "TikTok"; url = "https://tiktok.com/er.doug"; followerCount = 174000 },
      { name = "Twitter"; url = "https://twitter.com/nurselifeer"; followerCount = 14800 },
    ];
    ignore createSeedCreator("Doug Williams", "RN", "Emergency Room", "ER nurse and trauma expert sharing real stories, emergency prep tips, and insights from life on the ER floor.", "https://nursefluencers.com/photos/doug.jpg", erPlatforms, true);

    // Oncology influencer
    let oncoPlatforms = [
      { name = "Instagram"; url = "https://instagram.com/onconurse"; followerCount = 47000 },
      { name = "LinkedIn"; url = "https://linkedin.com/in/melanienurse"; followerCount = 3600 },
    ];
    ignore createSeedCreator("Melanie Brooks", "BSN, OCN", "Oncology", "Oncology nurse advocate and cancer care educator sharing stories that empower patients and nurses alike.", "https://nursefluencers.com/photos/melanie.jpg", oncoPlatforms, false);

    // Mental health nurse
    let mentalPlatforms = [
      { name = "YouTube"; url = "https://youtube.com/mentalhealthnurse"; followerCount = 52000 },
      { name = "Podcast"; url = "https://podcasts.com/nursewellness"; followerCount = 8400 },
    ];
    ignore createSeedCreator("Tyler Baker", "APRN, PMHNP", "Mental Health", "Psychiatric nurse practitioner focusing on mental health awareness, counseling, and wellness.", "https://nursefluencers.com/photos/tyler.jpg", mentalPlatforms, true);

    // Travel nurse
    let travelPlatforms = [
      { name = "TikTok"; url = "https://tiktok.com/travelnurseaudrey"; followerCount = 225000 },
      { name = "Instagram"; url = "https://instagram.com/travel_nurse_audrey"; followerCount = 28900 },
    ];
    ignore createSeedCreator("Audrey Chen", "RN", "Travel Nursing", "Experienced travel nurse sharing travel tips, job insights, and real-life experiences from around the world.", "https://nursefluencers.com/photos/audrey.jpg", travelPlatforms, true);

    isSeeded := true;
  };

  // Add creator - requires user permission
  public shared ({ caller }) func addCreator(name : Text, credentials : Text, specialty : Text, bio : Text, photoUrl : Text, platforms : [Platform], openToCollaborations : Bool) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add creators");
    };

    let creator : NurseCreator = {
      id = nextId;
      name;
      credentials;
      specialty;
      bio;
      photoUrl;
      platforms;
      openToCollaborations;
      submittedAt = Time.now();
    };

    creatorsStore.add(nextId, creator);
    nextId += 1;
    creator.id;
  };

  // Public read operations - accessible to all including guests
  public query ({ caller }) func getCreators() : async [NurseCreator] {
    let all = creatorsStore.values().toArray();
    all.sort();
  };

  public query ({ caller }) func getCreatorsByPlatform(platform : Text) : async [NurseCreator] {
    let filtered = List.empty<NurseCreator>();

    creatorsStore.entries().forEach(
      func((_, creator)) {
        let matches = creator.platforms.filter(
          func(p) {
            Text.equal(p.name, platform);
          }
        );
        if (matches.size() > 0) {
          filtered.add(creator);
        };
      }
    );
    filtered.toArray();
  };

  public query ({ caller }) func getCreatorsBySpecialty(filter : Text) : async [NurseCreator] {
    let filtered = List.empty<NurseCreator>();
    let filterLower = filter.toLower();

    creatorsStore.entries().forEach(
      func((_, creator)) {
        let specialtyContains = creator.specialty.toLower().contains(#text filterLower);
        if (specialtyContains) {
          filtered.add(creator);
        };
      }
    );
    filtered.toArray();
  };

  public shared ({ caller }) func clearAllCreators() : async () {
    Runtime.trap("clearAllCreators is deprecated & cannot be called anymore.");
  };

  public query ({ caller }) func countCreators() : async Nat {
    creatorsStore.size();
  };
};
