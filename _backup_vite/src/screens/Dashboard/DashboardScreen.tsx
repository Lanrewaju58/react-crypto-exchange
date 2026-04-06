// components
import Box from '../../components/Common/Box';
import SiteLayout from '../../layouts/SiteLayout';
import Header from '../../components/Header/Header';
import BankProcess from '../../components/Widgets/BankProcess/BankProcess';
import RecentActivity from '../../components/Widgets/RecentActivity/RecentActivity';

const DashboardScreen: React.FC = () => (
  <SiteLayout>
    <Header icon='account_balance_wallet' title='Wallet Overview' />
    
    <div className='flex flex-destroy flex-space-between' style={{ gap: '24px' }}>
      <div className='flex-1' style={{ minWidth: '400px' }}>
        <BankProcess />
      </div>
      
      <div className='flex-1' style={{ minWidth: '320px' }}>
        <div className='box glass' style={{ padding: '24px' }}>
          <h3 className='box-title'>
            <i className='material-icons' style={{ color: 'var(--accent-primary)' }}>info_outline</i>
            Deposit Instructions
          </h3>
          <div className='box-content flex flex-column' style={{ gap: '16px', lineHeight: '1.6' }}>
            <p>
              &bull; For bank transfers, the recipient section must include <strong className='brand-gradient'>"PayNa Global"</strong>.
            </p>
            <p>
              &bull; You can make Transfer/EFT transactions from all your individual, non-term accounts 
              to the listed accounts.
            </p>
            <p>
              &bull; Transfers made using ATMs will not be accepted as verifying 
              sender information is not possible.
            </p>
            <p>
              &bull; Your deposit will be automatically reflected in your PayNa account 
              after standard verification.
            </p>
          </div>
        </div>
      </div>
    </div>

    <div className='flex flex-destroy flex-space-between' style={{ gap: '24px', marginTop: '12px' }}>
      <div className='flex-1' style={{ minWidth: '400px' }}>
        <RecentActivity />
      </div>
      
      <div className='flex-1' style={{ minWidth: '320px' }}>
        <div className='box glass' style={{ padding: '24px' }}>
          <h3 className='box-title'>
            <i className='material-icons' style={{ color: 'var(--accent-primary)' }}>verified_user</i>
            Security & Withdrawals
          </h3>
          <div className='box-content flex flex-column' style={{ gap: '16px', lineHeight: '1.6' }}>
            <p>
              &bull; You can withdraw to any bank account registered under your own name. 
              Third-party withdrawals are strictly prohibited.
            </p>
            <p>&bull; The minimum withdrawal limit for PayNa users is 10 USDT.</p>
            <p>&bull; Real-time security checks are performed on every transaction for your protection.</p>
            <p>
              &bull; Withdrawal instructions outside of banking hours will be queued and 
              processed first thing in the morning.
            </p>
          </div>
        </div>
      </div>
    </div>
  </SiteLayout>
);

export default DashboardScreen;
