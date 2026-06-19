<?php

	// remove for production

	ini_set('display_errors', 'On');
	error_reporting(E_ALL);

	$executionStartTime = microtime(true);

    $url="http://api.geonames.org/wikipediaSearchJSON?formatted=true&title=" . $_GET['country'] . "&maxRows=40&username=hkmarcoot&style=full";

	$ch = curl_init();
	curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false);
	curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
	curl_setopt($ch, CURLOPT_URL,$url);

	$result=curl_exec($ch);

	curl_close($ch);

	$decode = json_decode($result,true);	

	if($decode['geonames'] == null){
		$url2="http://api.geonames.org/wikipediaSearchJSON?formatted=true&q=" . $_GET['country'] . "&maxRows=40&username=hkmarcoot&style=full";

		$ch2 = curl_init();
		curl_setopt($ch2, CURLOPT_SSL_VERIFYPEER, false);
		curl_setopt($ch2, CURLOPT_RETURNTRANSFER, true);
		curl_setopt($ch2, CURLOPT_URL,$url2);

		$result2=curl_exec($ch2);

		curl_close($ch2);

		$decode = json_decode($result2,true);
	}

	$output['status']['code'] = "200";
	$output['status']['name'] = "ok";
	$output['status']['description'] = "success";
	$output['status']['returnedIn'] = intval((microtime(true) - $executionStartTime) * 1000) . " ms";
	// $output['data'] = $decode['geonames'];

	$countryFound = false;
	
	// Search for country
    foreach($decode['geonames'] as $item){
        // Check if the key 'feature' exists in the array item
        if(array_key_exists('feature', $item)){
            if($item['feature'] == "country"){
                $output['data'] = $item;
                $countryFound = true;
                break;
            }
        }
    }

	// If country is not found, search for city
	if(!$countryFound){
		foreach($decode['geonames'] as $item){
			// Check if the key 'feature' exists in the array item
			if(array_key_exists('feature', $item)){
				if($item['feature'] == "city"){
					$output['data'] = $item;
					$countryFound = true;
					break;
				}
			}
		}
	}

	// If city is not found, search for landmark
	if(!$countryFound){
		foreach($decode['geonames'] as $item){
			// Check if the key 'feature' exists in the array item
			if(array_key_exists('feature', $item)){
				if($item['feature'] == "landmark"){
					$output['data'] = $item;
					$countryFound = true;
					break;
				}
			}
		}
	}

	// If landmark is not found, return the first result
	if(!$countryFound){
		$output['data'] = $decode['geonames'][0];
	}
	
	header('Content-Type: application/json; charset=UTF-8');

	echo json_encode($output); 

?>