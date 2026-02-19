import List "mo:core/List";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";



actor {
  public type Property = {
    title : Text;
    location : Text;
    propertyType : Text; // e.g. 1BHK, 2BHK
    carpetArea : Float;
    price : Nat;
    description : Text;
    amenities : [Text];
    images : [Text];
    contactInfo : Text;
  };

  var properties = List.fromArray<Property>([
    {
      title = "Spacious 1BHK Apartment in Virar";
      location = "Virar, Mumbai";
      propertyType = "1BHK";
      carpetArea = 800.0; // in sq.ft.
      price = 5000000; // price in INR
      description = "A large carpet size 1BHK apartment located in the heart of Virar. Close to major amenities and transport links.";
      amenities = ["Swimming Pool", "Gym", "Garden", "Parking"];
      images = [
        "https://example.com/image1.jpg",
        "https://example.com/image2.jpg",
      ];
      contactInfo = "Contact: +91-1234567890, Email: info@virarproperties.com";
    },
    {
      title = "Modern 2BHK in Virar West";
      location = "Virar West, Mumbai";
      propertyType = "2BHK";
      carpetArea = 1200.0; // in sq.ft.
      price = 7500000; // price in INR
      description = "A beautifully designed 2BHK apartment with all modern amenities. Ideal for families looking for comfort and convenience.";
      amenities = ["Club House", "Children's Play Area", "Security", "Lift"];
      images = [
        "https://example.com/image3.jpg",
        "https://example.com/image4.jpg",
      ];
      contactInfo = "Contact: +91-9876543210, Email: sales@virarhomes.com";
    },
  ]);

  /// Retrieves all property listings
  public query ({ caller }) func getAllProperties() : async [Property] {
    properties.toArray();
  };
};
