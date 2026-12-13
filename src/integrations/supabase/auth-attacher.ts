export const attachSupabaseAuth = async ({
  next,
}: {
  next: () => Promise<any>;
}) => {
  return next();
};