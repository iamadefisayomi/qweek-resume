import { _professions } from '@/_dummyData/sample'
import { ReactSearchAutocomplete } from 'react-search-autocomplete'

export function DropdownForm ({setInputValue}: {setInputValue?: any}) {

  const handleOnSearch = (string: any, results: any) => {
    // console.log(string, results)
  }


  const handleOnSelect = (item: any) => {
    setInputValue(item.name)
  }

  const formatResult = (item: any) => <span className='text-xs capitalize font-medium'>{item.name}</span>

  return (
        <ReactSearchAutocomplete
        items={_professions.map((name, id) => ({name, id}))}
        onSearch={handleOnSearch}
        onSelect={handleOnSelect}
        autoFocus
        formatResult={formatResult}
        className="w-full"
        showIcon={false}
        showNoResultsText='No profession found'
        placeholder='Type to search'
        styling={{
            borderRadius: '8px',
            boxShadow: 'none',
            fontSize: '12px',
            height: '36px',
        }}
        />
  )
}