import { updateProfile } from '../_actions/action';
import { getInputClassName } from '@/components/ui/inputStyles';

export interface UserDetails {
  first_name?: string | null;
  last_name?: string | null;
  mobile_number?: string | null;
}

export interface PlayerDetails {
  first_name?: string | null;
  last_name?: string | null;
}

export function PlayerProfile({
  userDetails,
  playerDetails,
}: {
  userDetails?: UserDetails | null;
  playerDetails?: PlayerDetails | null;
}) {
  return (
    <section className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 space-y-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-bold text-slate-900">Profile Details</h2>
        {playerDetails && (
          <p className="text-sm text-slate-500">
            Linked Player: {playerDetails.first_name} {playerDetails.last_name}
          </p>
        )}
      </div>
      <form action={updateProfile} className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="profile-first-name" className="text-sm font-medium text-slate-700">
            First Name
          </label>
          <input
            id="profile-first-name"
            name="firstName"
            type="text"
            defaultValue={userDetails?.first_name || ''}
            required
            className={getInputClassName()}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="profile-last-name" className="text-sm font-medium text-slate-700">
            Last Name
          </label>
          <input
            id="profile-last-name"
            name="lastName"
            type="text"
            defaultValue={userDetails?.last_name || ''}
            required
            className={getInputClassName()}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="profile-mobile" className="text-sm font-medium text-slate-700">
            Mobile Number
          </label>
          <input
            id="profile-mobile"
            name="mobileNumber"
            type="tel"
            defaultValue={userDetails?.mobile_number || ''}
            className={getInputClassName()}
          />
        </div>
        <button
          type="submit"
          className="w-full h-12 bg-slate-900 text-white rounded-xl font-semibold text-sm hover:bg-slate-800 active:scale-[0.98] transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900"
        >
          Save Changes
        </button>
      </form>
    </section>
  );
}
