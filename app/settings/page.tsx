

export default function SettingsPage() {
  return <>
     <div>SettingsPage</div>
     <form>
        <label>Photo Repository. Store photos in this location</label>
        <input type="file"  webkitdirectory="true" name="output directory"/>
        <button type="submit">Save</button>
     </form>
  </>;
}