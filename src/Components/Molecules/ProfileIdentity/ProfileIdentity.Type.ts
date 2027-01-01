export type ProfileIdentityProps = {
  name: string
  onRename?: (name: string) => boolean | Promise<boolean>
  readOnly?: boolean
}
