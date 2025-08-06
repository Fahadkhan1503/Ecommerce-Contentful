const CONTENTFUL_ACCESS_KEY = "feFZx2q5-XZZ5jOtCEsgVoeNT34Ew_lNXvmo1SQAvjM";
const CONTENTFUL_SPACE_ID = "30uigsy3f4ps";


export async function fetchStore() {
  const url = `https://cdn.contentful.com/spaces/${CONTENTFUL_SPACE_ID}/entries?access_token=${CONTENTFUL_ACCESS_KEY}&content_type=store`;
   try {
    const response = await fetch(url);
    if (!response.ok) {
      console.log(response, process.env);

      throw new Error("Failed to fetch data from Contentful");
    }
    const data = await response.json();

    // Resolve links to include full image data
    const resolvedItems = data.items.map((item: any) => {
      for (let i = 0; i < item.fields.image.length; i++) {
        const element = item.fields.image[i];
        console.log("yaha bhr", element);

        if (element && element.sys) {
          console.log("yaha", element.sys.id);
          const imageAsset = data.includes.Asset.find(
            (asset: any) => asset.sys.id === element.sys.id
          );
          if (imageAsset) {
            console.log("yaha mila");

            item.fields.image = imageAsset;
          }
        }
      }
      return item;
    });

    return resolvedItems;
  } catch (error) {
    console.error("Error fetching data:", error);
    throw error;
  }
}
