export type PlayerProfileIdentityProps = {
  name: string
  onRename?: (name: string) => boolean | Promise<boolean>
  readOnly?: boolean
}
