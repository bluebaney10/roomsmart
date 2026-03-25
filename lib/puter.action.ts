import puter from "@heyputer/puter.js";
import {
  getOrCreateHostingConfig,
  uploadImageToHosting,
} from "./puter.hosting";
import { isHostedUrl } from "./utils";
import { PUTER_WORKER_URL } from "./constants";

export const signIn = async () => await puter.auth.signIn();

export const signOut = () => puter.auth.signOut();

export const getCurrentUser = async () => {
  try {
    return await puter.auth.getUser();
  } catch {
    return null;
  }
};

/*
Save project(floor plan + render image) to Puter 
*/
export const createProject = async ({
  item,
  visibility = "private",
}: CreateProjectParams): Promise<DesignItem | null | undefined> => {
  const projectId = item.id;

  //Step 1: Prepare Hosting
  const hosting = await getOrCreateHostingConfig();

  /*
   Step 2: Upload image to hosting 
    - hostedSource -> floor plan that user uploaded
    - hostedRender -> 3D render from system

   after upload must resolve URL by
    - upload success -> use new url
    - if hosted URL already -> use same url
    - else -> return null
  */
  const hostedSource = projectId
    ? await uploadImageToHosting({
        hosting,
        url: item.sourceImage,
        projectId,
        label: "source",
      })
    : null;

  const hostedRender =
    projectId && item.renderedImage
      ? await uploadImageToHosting({
          hosting,
          url: item.renderedImage,
          projectId,
          label: "rendered",
        })
      : null;

  const resolvedSource =
    hostedSource?.url ||
    (isHostedUrl(item.sourceImage) ? item.sourceImage : "");

  if (!resolvedSource) {
    console.warn("Failed to host source image, skipping save.");
    return null;
  }

  //Step 3: Save data to Worker API

  const resolvedRender = hostedRender?.url
    ? hostedRender?.url
    : item.renderedImage && isHostedUrl(item.renderedImage)
      ? item.renderedImage
      : undefined;

  const {
    sourcePath: _sourcePath,
    renderedPath: _renderedPath,
    publicPath: _publicPath,
    ...rest
  } = item;

  const payload = {
    ...rest,
    sourceImage: resolvedSource,
    renderedImage: resolvedRender,
  };

  try {
    return payload;
  } catch (error) {
    console.log("Failed to save project", error);
    return null;
  }

  // try {
  //   const response = await puter.workers.exec(
  //     `${PUTER_WORKER_URL}/api/projects/save`,
  //     {
  //       method: "POST",
  //       body: JSON.stringify({
  //         project: payload,
  //         visibility,
  //       }),
  //     },
  //   );

  //   if (!response.ok) {
  //     console.error("failed to save the project", await response.text());
  //     return null;
  //   }

  //   const data = (await response.json()) as { project?: DesignItem | null };

  //   return data?.project ?? null;
  // } catch (e) {
  //   console.log("Failed to save project", e);
  //   return null;
  // }
};
